import { type KeyCodes, KeyCodesMap } from './KeyCodes.js';

export type WsConnectionState = 'connecting' | 'open' | 'closed' | 'error';
export type StreamTransportMode = 'video' | 'mjpeg' | 'off';

export type ScrcpyVideoConfig = {
  profileIndex: number;
  constraintSet: number;
  levelIndex: number;
  encodedWidth: number;
  encodedHeight: number;
  croppedWidth: number;
  croppedHeight: number;
  frameRate?: number;
  spsPps: Uint8Array;
};

export type ScrcpyVideoFrame = {
  keyframe: boolean;
  pts: bigint;
  data: Uint8Array;
};

const KEY_CODE_BY_KEY_OR_CODE: Record<string, KeyCodes> = {
  Enter: KeyCodesMap.KEYCODE_ENTER,
  NumpadEnter: KeyCodesMap.KEYCODE_NUMPAD_ENTER,
  Backspace: KeyCodesMap.KEYCODE_DEL,
  Delete: KeyCodesMap.KEYCODE_FORWARD_DEL,
  ArrowLeft: KeyCodesMap.KEYCODE_DPAD_LEFT,
  ArrowRight: KeyCodesMap.KEYCODE_DPAD_RIGHT,
  ArrowUp: KeyCodesMap.KEYCODE_DPAD_UP,
  ArrowDown: KeyCodesMap.KEYCODE_DPAD_DOWN,
  Tab: KeyCodesMap.KEYCODE_TAB,
  Escape: KeyCodesMap.KEYCODE_ESCAPE,
  PageUp: KeyCodesMap.KEYCODE_PAGE_UP,
  PageDown: KeyCodesMap.KEYCODE_PAGE_DOWN,
  Home: KeyCodesMap.KEYCODE_MOVE_HOME,
  End: KeyCodesMap.KEYCODE_MOVE_END,
  Insert: KeyCodesMap.KEYCODE_INSERT,
  Space: KeyCodesMap.KEYCODE_SPACE,
  F1: KeyCodesMap.KEYCODE_F1,
  F2: KeyCodesMap.KEYCODE_F2,
  F3: KeyCodesMap.KEYCODE_F3,
  F4: KeyCodesMap.KEYCODE_F4,
  F5: KeyCodesMap.KEYCODE_F5,
  F6: KeyCodesMap.KEYCODE_F6,
  F7: KeyCodesMap.KEYCODE_F7,
  F8: KeyCodesMap.KEYCODE_F8,
  F9: KeyCodesMap.KEYCODE_F9,
  F10: KeyCodesMap.KEYCODE_F10,
  F11: KeyCodesMap.KEYCODE_F11,
  F12: KeyCodesMap.KEYCODE_F12,
};

function decodeBase64Bytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

export type RemoteDeviceWsOptions = {
  token?: string;
  initialStreamMode?: StreamTransportMode;
  initialThrottleMs?: number;
};

export class RemoteDeviceWs {
  public readonly phoneWs: WebSocket;
  public onMJPEG: (blob: Blob) => void = () => {};
  public onVideoConfig: (conf: ScrcpyVideoConfig) => void = () => {};
  public onVideoFrame: (frame: ScrcpyVideoFrame) => void = () => {};
  public onStateChange: (state: WsConnectionState) => void = () => {};
  public onServerError: (error: string) => void = () => {};

  constructor(baseUrl: string, options?: RemoteDeviceWsOptions | string) {
    const opts: RemoteDeviceWsOptions = typeof options === 'string' ? { token: options } : (options ?? {});
    const initialMode: StreamTransportMode =
      opts.initialStreamMode ?? (typeof VideoDecoder !== 'undefined' ? 'video' : 'mjpeg');
    const phoneUrl = baseUrl.replace(/^http/, 'ws');
    this.phoneWs = new WebSocket(phoneUrl);
    this.phoneWs.binaryType = 'arraybuffer';

    this.phoneWs.onopen = () => {
      if (opts.token) {
        this.phoneWs.send(`auth ${opts.token}`);
      }
      if (opts.initialThrottleMs && opts.initialThrottleMs > 0) {
        this.phoneWs.send(`THROTTLE ${Math.round(opts.initialThrottleMs)}`);
      }
      if (initialMode === 'video') {
        this.phoneWs.send('VIDEO on');
      } else if (initialMode === 'mjpeg') {
        this.phoneWs.send('MJPEG on');
      }
      this.onStateChange('open');
    };

    this.phoneWs.onmessage = (message) => {
      if (message.data instanceof ArrayBuffer) {
        const buf = message.data;
        if (buf.byteLength < 2) return;
        const bytes = new Uint8Array(buf);

        // JPEG SOI marker 0xFF 0xD8
        if (bytes[0] === 0xff && bytes[1] === 0xd8) {
          this.onMJPEG(new Blob([buf], { type: 'image/jpeg' }));
          return;
        }

        // Scrcpy H264 config packet (0x8f = 143)
        if (bytes[0] === 143) {
          try {
            const jsonStr = new TextDecoder().decode(bytes.subarray(1));
            const raw = JSON.parse(jsonStr) as {
              profileIndex: number;
              constraintSet: number;
              levelIndex: number;
              encodedWidth: number;
              encodedHeight: number;
              croppedWidth: number;
              croppedHeight: number;
              frameRate?: number;
              spsPpsBase64?: string;
            };
            this.onVideoConfig({
              profileIndex: raw.profileIndex,
              constraintSet: raw.constraintSet,
              levelIndex: raw.levelIndex,
              encodedWidth: raw.encodedWidth,
              encodedHeight: raw.encodedHeight,
              croppedWidth: raw.croppedWidth,
              croppedHeight: raw.croppedHeight,
              frameRate: raw.frameRate,
              spsPps: raw.spsPpsBase64 ? decodeBase64Bytes(raw.spsPpsBase64) : new Uint8Array(0),
            });
          } catch {
            // ignore malformed config frame
          }
          return;
        }

        // Scrcpy H264 video frame ('k' = 107 keyframe, 'u' = 117 delta)
        if ((bytes[0] === 107 || bytes[0] === 117) && buf.byteLength > 9) {
          const view = new DataView(buf);
          const pts = view.getBigInt64(1, false);
          this.onVideoFrame({
            keyframe: bytes[0] === 107,
            pts,
            data: bytes.subarray(9),
          });
          return;
        }
        return;
      }

      if (typeof message.data === 'string') {
        try {
          const parsed = JSON.parse(message.data) as { error?: string; message?: string };
          const errText = parsed.error || parsed.message;
          if (errText && !errText.includes('no auth needed')) {
            this.onServerError(errText);
          }
        } catch {
          if (message.data.trim()) {
            this.onServerError(message.data.trim());
          }
        }
      }
    };

    this.phoneWs.onclose = () => {
      this.onStateChange('closed');
    };

    this.phoneWs.onerror = () => {
      this.onStateChange('error');
    };
  }

  private safeSend(payload: string): boolean {
    if (this.phoneWs.readyState !== WebSocket.OPEN) return false;
    this.phoneWs.send(payload);
    return true;
  }

  get isOpen(): boolean {
    return this.phoneWs.readyState === WebSocket.OPEN;
  }

  setMjpeg(mode: 'on' | 'off' | 'once'): boolean {
    return this.safeSend(`MJPEG ${mode}`);
  }

  setVideo(mode: 'on' | 'off'): boolean {
    return this.safeSend(`VIDEO ${mode}`);
  }

  setThrottle(ms: number): boolean {
    return this.safeSend(`THROTTLE ${Math.max(30, Math.round(ms))}`);
  }

  sendText(text: string): boolean {
    if (!text) return false;
    return this.safeSend(`text ${text}`);
  }

  screenMouseUp(px: number, py: number): boolean {
    return this.safeSend(`u ${px.toFixed(4)} ${py.toFixed(4)}`);
  }

  screenMouseDown(px: number, py: number): boolean {
    return this.safeSend(`d ${px.toFixed(4)} ${py.toFixed(4)}`);
  }

  screenMouseDrag(px: number, py: number): boolean {
    return this.safeSend(`m ${px.toFixed(4)} ${py.toFixed(4)}`);
  }

  screenMouseOut(): boolean {
    return this.safeSend('u');
  }

  screenScroll(px: number, py: number, hScroll: number, vScroll: number): boolean {
    return this.safeSend(`scroll ${px.toFixed(4)} ${py.toFixed(4)} ${Math.round(hScroll)} ${Math.round(vScroll)}`);
  }

  rotateDevice(): boolean {
    return this.safeSend('rotate');
  }

  setNotificationPanel(open: boolean): boolean {
    return this.safeSend(`panel ${open ? 'open' : 'close'}`);
  }

  keyPress(keyCode: KeyCodes | number): boolean {
    return this.safeSend(`key PRESS ${keyCode}`);
  }

  keyDown(keyCode: KeyCodes | number): boolean {
    return this.safeSend(`key DOWN ${keyCode}`);
  }

  keyUp(keyCode: KeyCodes | number): boolean {
    return this.safeSend(`key UP ${keyCode}`);
  }

  handleKeyboardEvent(event: KeyboardEvent): boolean {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return false;
    }
    const { key, code } = event;
    const mapped = KEY_CODE_BY_KEY_OR_CODE[key] ?? KEY_CODE_BY_KEY_OR_CODE[code];
    if (mapped !== undefined) {
      event.preventDefault();
      return this.keyPress(mapped);
    }
    if (key.length === 1) {
      event.preventDefault();
      if (key === ' ') {
        return this.keyPress(KeyCodesMap.KEYCODE_SPACE);
      }
      return this.sendText(key);
    }
    return false;
  }

  screenKeypress(event: KeyboardEvent): void {
    this.handleKeyboardEvent(event);
  }

  close(): void {
    if (this.phoneWs.readyState === WebSocket.OPEN || this.phoneWs.readyState === WebSocket.CONNECTING) {
      this.phoneWs.close();
    }
  }
}
