import { WebSocket } from 'ws';
import { throttle } from 'throttle-debounce';
import { H264Configuration, KeyCodes, VideoStreamFramePacket } from '@u4/adbkit';
import sharp from 'sharp';

import { DeviceService } from './device.service.js';
import PhoneGUI, { KeyEventAction, type KeyEventType } from './PhoneGUI.js';
import { logAction } from '../common/Logger.js';
import { DbService } from '../db/db.service.js';
import { WsHandlerCommon } from './WsHandlerCommon.js';

const pconfframe = new Uint8Array([143]); // 0x8f config header byte
const zero = BigInt(0);

export class WsHandlerSession extends WsHandlerCommon {
  device?: PhoneGUI;
  /** is screen jpeg being streamed */
  screening = false;
  fallbackScreenTimer?: ReturnType<typeof setInterval>;

  /** is scrcpy h264 video being streamed */
  streaming = false;
  nbFrame = 0;
  throttleMs = 500;

  prevX = 0;
  prevY = 0;

  sendImg?: throttle<(data: Buffer) => void>;
  sendImgHook = (data: Buffer) => {
    if (!this.sendImg) throw new Error('sendImg is not initialized, WsHandlerSession is not started');
    this.sendImg(data);
  };

  log(msg: string) {
    logAction(this.serial, msg);
  }

  sendConfigHook = (data: H264Configuration): Promise<void> => {
    if (this.wsc.readyState !== WebSocket.OPEN) return Promise.resolve();
    const spsPpsBase64 = Buffer.from(data.data).toString('base64');
    const msg = Buffer.from(
      JSON.stringify({
        profileIndex: data.profileIndex,
        constraintSet: data.constraintSet,
        levelIndex: data.levelIndex,
        encodedWidth: data.encodedWidth,
        encodedHeight: data.encodedHeight,
        croppedWidth: data.croppedWidth,
        croppedHeight: data.croppedHeight,
        frameRate: data.frameRate,
        spsPpsBase64,
      }),
    );
    const buf = new Uint8Array(msg.length + 1);
    buf.set(pconfframe);
    buf.set(msg, 1);

    return new Promise<void>((resolv, reject) => {
      this.wsc.send(buf, (error) => {
        if (error) {
          reject(error);
        } else {
          resolv();
        }
      });
    });
  };

  sendVideoHook = async (data: VideoStreamFramePacket): Promise<void> => {
    if (this.wsc.readyState !== WebSocket.OPEN) return;
    if (this.nbFrame === 0 && data.config) {
      await this.sendConfigHook(data.config);
    }
    this.nbFrame++;
    const buf = Buffer.allocUnsafe(data.data.byteLength + 9);
    buf.write(data.keyframe ? 'k' : 'u', 0, 1, 'ascii');
    buf.writeBigInt64BE(data.pts ?? zero, 1);
    buf.set(data.data, 9);
    this.wsc.send(buf);
  };

  constructor(
    dbService: DbService,
    private phoneService: DeviceService,
    wsc: WebSocket,
    private serial: string,
  ) {
    super(dbService, wsc);
  }

  async start(): Promise<this> {
    if (this.user && !this.user.allowDevice(this.serial)) {
      this.wsc.close(1014, 'Unauthorized');
      return this;
    }
    this.wsc.onmessage = this.processMessage;
    try {
      this.device = await this.phoneService.getPhoneGui(this.serial);
    } catch (e) {
      this.wsc.close(1014, (e as Error).message);
      return this;
    }
    this.setThrottle(500);
    this.flushQueue(this.processMessage);
    this.wsc.onclose = () => {
      if (this.device) {
        this.stopScreen(this.device);
        void this.stopVideo(this.device);
      }
      this.notifyDisconect();
    };
    return this;
  }

  private sendError(error: string) {
    if (this.wsc.readyState === WebSocket.OPEN) {
      this.wsc.send(JSON.stringify({ error }));
    }
  }

  /**
   * queue message if not ready or process incoming message
   */
  processMessage = async (event: WebSocket.MessageEvent): Promise<void> => {
    if (!this.device) {
      this.queue(event);
      return;
    }
    const msg = event.data.toString();
    try {
      const p = msg.indexOf(' ');
      let cmd = '';
      let param = '';

      if (p === -1) {
        cmd = msg;
      } else {
        cmd = msg.substring(0, p);
        param = msg.substring(p + 1);
      }

      switch (cmd) {
        case 'exit':
          this.close('bye');
          break;
        case 'auth':
          this.sendError('already authenticated or no auth needed');
          break;
        case 'mjpeg':
        case 'MJPEG':
          if (param === '1' || param === 'on') await this.startScreen(this.device);
          else if (param === '0' || param === 'off') this.stopScreen(this.device);
          else if (param === 'once') await this.onceScreen(this.device);
          else this.sendError('invalid param expect screen on/off/once');
          break;
        case 'video':
        case 'VIDEO':
          if (param === '1' || param === 'on') await this.startVideo(this.device);
          else if (param === '0' || param === 'off') await this.stopVideo(this.device);
          else this.sendError('invalid param expect video on/off');
          break;
        case 'throttle':
        case 'THROTTLE':
          if (param.match(/^[0-9]+$/)) this.setThrottle(param);
          else this.sendError('invalid param expect throttle number');
          break;
        case 'm':
        case 'M': {
          const [p1, p2] = param.split(' ');
          this.prevX = Number(p1);
          this.prevY = Number(p2);
          await this.device.touchMove(this.prevX, this.prevY, true);
          break;
        }
        case 'd':
        case 'D': {
          const [p1, p2] = param.split(' ');
          this.prevX = Number(p1);
          this.prevY = Number(p2);
          await this.device.touchDown(this.prevX, this.prevY, true);
          break;
        }
        case 'u':
        case 'U': {
          if (param.trim()) {
            const [p1, p2] = param.trim().split(' ');
            if (p1 !== undefined && p2 !== undefined) {
              this.prevX = Number(p1);
              this.prevY = Number(p2);
            }
          }
          await this.device.touchUp(this.prevX, this.prevY, true);
          break;
        }
        case 'scroll':
        case 'SCROLL': {
          const [px, py, hs, vs] = param.split(' ').map(Number);
          if ([px, py, hs, vs].every((n) => Number.isFinite(n))) {
            await this.device.scroll(px, py, hs, vs);
          }
          break;
        }
        case 'rotate':
        case 'ROTATE': {
          await this.device.rotateDevice();
          break;
        }
        case 'panel':
        case 'PANEL': {
          if (param === 'open' || param === '1') await this.device.expandNotifications();
          else await this.device.collapsePanels();
          break;
        }
        case 'text':
        case 'TEXT':
        case 't': {
          await this.device.doText(param);
          break;
        }
        case 'key':
        case 'KEY':
        case 'k': {
          const [type, key] = param.split(' ');
          let keyEvent: KeyEventType;
          switch (type) {
            case 'UP':
            case 'up':
            case 'U':
            case 'u':
              keyEvent = KeyEventAction.UP;
              break;
            case 'DOWN':
            case 'down':
            case 'D':
            case 'd':
              keyEvent = KeyEventAction.DOWN;
              break;
            case 'PRESS':
            case 'press':
            case 'P':
            case 'p':
              keyEvent = KeyEventAction.PRESS;
              break;
            default: {
              const errMsg = `Invalid sub-key type: ${type} valid types: UP/DOWN/PRESS`;
              this.sendError(errMsg);
              this.log(`default RCV "${msg}" bad type: ${type}`);
              return;
            }
          }
          const keyCode = Number(key) as KeyCodes;
          await this.device.doKeyEvent({ event: keyEvent, keyCode });
          break;
        }
        default:
          this.invalidInput(msg);
      }
    } catch (e) {
      this.log(`WsHandlerSession error handling message: "${msg}": ${e}`);
    }
  };

  invalidInput(msg: string) {
    this.sendError(`Invalid function "${msg}" expect: exit / MJPEG / VIDEO / throttle / M / D / U / scroll / rotate / panel / text / key`);
    this.log(`default RCV "${msg}"`);
  }

  setThrottle(ms: number | string): void {
    this.throttleMs = Math.max(30, Number(ms) || 500);
    this.sendImg = throttle(this.throttleMs, (data: Buffer) => {
      if (this.wsc.readyState === WebSocket.OPEN) {
        this.wsc.send(data);
      }
    });
  }

  private async sendScreencapFallbackJpeg(device: PhoneGUI): Promise<void> {
    if (this.wsc.readyState !== WebSocket.OPEN) return;
    const { png } = await device.capturePng(Math.max(150, this.throttleMs));
    const jpg = await sharp(png).jpeg({ quality: 75 }).toBuffer();
    if (this.wsc.readyState === WebSocket.OPEN) {
      this.wsc.send(jpg);
    }
  }

  async onceScreen(device: PhoneGUI) {
    try {
      if (device._lastCaptureJpg) {
        this.wsc.send(device._lastCaptureJpg);
        return;
      }
      try {
        const cap = await device.getMinicap();
        cap.once('data', (data) => {
          this.sendImg?.(data);
        });
      } catch {
        await this.sendScreencapFallbackJpeg(device);
      }
    } catch (error) {
      this.sendError(`Snapshot error: ${(error as Error).message}`);
    }
  }

  async startScreen(device: PhoneGUI) {
    if (this.screening) return;
    this.screening = true;
    try {
      await device.getMinicap();
      if (device._lastCaptureJpg && this.wsc.readyState === WebSocket.OPEN) {
        this.wsc.send(device._lastCaptureJpg);
      }
      device.on('jpeg', this.sendImgHook);
      device.once('disconnect', () => {
        this.stopScreen(device);
        this.wsc.close(1012);
      });
    } catch (error) {
      this.log(`Minicap unavailable on ${this.serial} (${(error as Error).message}), using screencap JPEG fallback`);
      let busy = false;
      await this.sendScreencapFallbackJpeg(device).catch(() => undefined);
      this.fallbackScreenTimer = setInterval(
        () => {
          if (busy || !this.screening || this.wsc.readyState !== WebSocket.OPEN) return;
          busy = true;
          void this.sendScreencapFallbackJpeg(device)
            .catch(() => undefined)
            .finally(() => {
              busy = false;
            });
        },
        Math.max(400, this.throttleMs),
      );
    }
  }

  stopScreen = (device: PhoneGUI) => {
    if (this.fallbackScreenTimer) {
      clearInterval(this.fallbackScreenTimer);
      this.fallbackScreenTimer = undefined;
    }
    if (this.screening) {
      try {
        device.off('jpeg', this.sendImgHook);
        this.screening = false;
      } catch (error) {
        this.close(error as Error);
      }
    }
  };

  async startVideo(device: PhoneGUI) {
    if (this.streaming) return;
    try {
      const scrcpy = await device.getScrcpy();
      this.streaming = true;
      this.nbFrame = 0;
      scrcpy.on('config', this.sendConfigHook);
      scrcpy.on('frame', this.sendVideoHook);
      if (scrcpy.videoConfig) {
        await this.sendConfigHook(scrcpy.videoConfig);
        this.nbFrame++;
        await scrcpy.resetVideo().catch(() => undefined);
      }
      device.once('disconnect', () => {
        void this.stopVideo(device);
        this.wsc.close(1012);
      });
      this.log('StartVideo ready');
    } catch (error) {
      this.streaming = false;
      this.log(`WsHandlerSession error starting scrcpy video: ${error}`);
      this.sendError(`Scrcpy video unavailable: ${(error as Error).message}`);
    }
  }

  async stopVideo(device: PhoneGUI) {
    if (this.streaming) {
      this.streaming = false;
      try {
        const scrcpy = await device.getScrcpy();
        scrcpy.off('config', this.sendConfigHook);
        scrcpy.off('frame', this.sendVideoHook);
      } catch {
        // ignore if scrcpy already stopped
      }
    }
  }
}
