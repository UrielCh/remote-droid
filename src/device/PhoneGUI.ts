import fs from 'node:fs';
import { EventEmitter } from 'node:events';

import { isPromiseResolved } from 'promise-status-async';
import { NotFoundException } from '@nestjs/common';
import pc from 'picocolors';
import {
  type Device,
  DeviceClient,
  type KeyCodes,
  KeyCodesMap,
  Minicap,
  type MinicapOptions,
  type MotionEvent,
  MotionEventMap,
  type RebootType,
  Scrcpy,
  type ScrcpyOptions,
  Utils,
} from '@u4/adbkit';
import { logAction } from '../common/Logger.js';
import { Namespace, SettingsGlobalKey, SettingsKey, SettingsSecureKey, SettingsSystemKey } from '../schemas/vars.js';
import { PngScreenShot } from './pngScreenShot.js';
import pto from '../common/pto.js';

export const KeyEventAction = {
  DOWN: 'DOWN',
  UP: 'UP',
  PRESS: 'PRESS',
} as const;

export type KeyEventType = (typeof KeyEventAction)[keyof typeof KeyEventAction];

export type KeyEventRequest = {
  event: KeyEventType;
  keyCode: KeyCodes;
  shiftKey?: boolean;
  ctrlKey?: boolean;
  altKey?: boolean;
  metaKey?: boolean;
};

export type PhoneState = {
  lastEv: string;
  nbHit: number;
  nbFail: number;
  pass: number;
};

const pointerId = BigInt('0xFFFFFFFFFFFFFFFF');
const PRELOAD_SERVICES = false;
/**
 * enforce EventEmitter typing
 */
interface IEmissions {
  // a new jpeg get captured
  jpeg: (data: Buffer) => void;
  // a capture process get disonectedl
  disconnect: (cause: string) => void;
  tap: (data: { x: number; y: number; durration: number }) => void;
  swipe: (data: { x1: number; y1: number; x2: number; y2: number; durration: number }) => void;
}

export default class PhoneGUI extends EventEmitter {
  propsTime = 0;
  props?: Promise<Record<string, string>>;

  closed = false;
  #serial: string;
  offline = 0;
  hostname = '';
  public readonly client: DeviceClient;
  private size?: { width: number; height: number };
  private scrcpyDims?: { width: number; height: number };

  private _scrcpy?: Promise<Scrcpy>;
  private _minicap?: Promise<Minicap>;

  private mode: {
    USE_scrcpy?: Partial<ScrcpyOptions>;
    USE_minicap?: Partial<MinicapOptions>;
  };

  public get serial(): string {
    return this.#serial;
  }

  constructor(public readonly device: Device) {
    super();
    this.client = device.getClient();
    const scrcpyVersion = (process.env.SCRCPY_VERSION || '3.3.1') as ScrcpyOptions['version'];
    this.mode = {
      USE_scrcpy: {
        version: scrcpyVersion,
        videoCodec: 'h264',
        maxSize: Number(process.env.SCRCPY_MAX_SIZE || '800'),
        maxFps: Number(process.env.SCRCPY_MAX_FPS || '30'),
        ...(process.env.SCRCPY_JAR_PATH ? { jarPath: process.env.SCRCPY_JAR_PATH } : {}),
      },
      USE_minicap: {},
    };
    this.#serial = device.id;
  }

  public on = <K extends keyof IEmissions>(event: K, listener: IEmissions[K]): this => super.on(event, listener);
  public off = <K extends keyof IEmissions>(event: K, listener: IEmissions[K]): this => super.off(event, listener);
  public once = <K extends keyof IEmissions>(event: K, listener: IEmissions[K]): this => super.once(event, listener);
  public emit = <K extends keyof IEmissions>(event: K, ...args: Parameters<IEmissions[K]>): boolean => super.emit(event, ...args);

  public async initPhoneGUI(maxTime?: number): Promise<this> {
    await this.initPhoneCtrl(maxTime);
    return this;
  }

  public startCount = 0;
  public startId = 0;
  public running = false;

  public reboot(type?: RebootType): Promise<boolean> {
    return this.client.reboot(type);
  }

  nextEvent: Promise<any> = Promise.resolve('');

  queueEvent(next: () => Promise<any>, name: string, timeout = 5000): Promise<any> {
    const up = this.nextEvent.then(async () => {
      try {
        const p = pto(next(), timeout);
        await p;
        return p;
      } catch (e) {
        const msg = `queueEvent ${this.#serial} Error/Timeout(${timeout}ms) on ${name}: ${(e as Error).message || e}`;
        logAction(this.#serial, msg);
        console.log(msg);
      }
    });
    this.nextEvent = up;
    return up;
  }

  /**
   * boost transition
   */
  async boostTransition(): Promise<number> {
    let changes = 0;
    const settings = await this.getSettings('global');
    if (settings.animator_duration_scale != '0.05') {
      await this.setSetting('global', 'animator_duration_scale', '0.05');
      changes++;
    }
    if (settings.transition_animation_scale != '0.05') {
      await this.setSetting('global', 'transition_animation_scale', '0.05');
      changes++;
    }
    if (settings.window_animation_scale != '0.05') {
      await this.setSetting('global', 'window_animation_scale', '0.05');
      changes++;
    }
    return changes;
  }
  /**
   *  change brightness
   * @param value 0-255
   */
  brightness(value: number): Promise<string> {
    return this.shell(`su -c "echo ${value} > /sys/devices/platform/soc/ae00000.qcom,mdss_mdp/backlight/panel0-backlight/brightness"`);
  }

  /**
   * enable / disable wifi
   */
  setWifi(enable: boolean): Promise<string> {
    const action = enable ? 'enable' : 'disable';
    this.log(`Set wifi ${action}`);
    return this.shell(`svc wifi ${action}`);
  }

  setData(enable: boolean): Promise<string> {
    const action = enable ? 'enable' : 'disable';
    this.log(`Set mobile data ${action}`);
    return this.shell(`svc data ${action}`);
  }

  clipboardEnabled = false;
  /**
   * install Adb Clipboard_v2.0
   */
  // async enableClipboard(): Promise<void> {
  //   if (this.clipboardEnabled) return;
  //   const pkgs = new Set(await this.client.getPackages());
  //   this.log("EnableClipboard");
  //   if (!pkgs.has("ch.pete.adbclipboard")) {
  //     await this.client.install(resources.apk("Adb Clipboard_v2.0_apkpure.com.apk"));
  //   }
  //   this.clipboardEnabled = true;
  // }

  log(action: string): void {
    if (action.length > 200) action = action.substring(0, 200);
    const text = action;
    logAction(this.#serial, text);
  }

  log2(msg: string): void {
    logAction(this.#serial, msg);
  }

  async killProcess(pkg: string): Promise<boolean> {
    let processes = await this.client.getPs('-A');
    processes = processes.filter((p) => p.NAME === pkg);
    if (processes.length) {
      this.log(`Killing ${pkg} PID: ${processes[0].PID}`);
      const resp = await this.client.shell(`su -c 'kill ${processes[0].PID}'`);
      const txt = (await Utils.readAll(resp)).toString('utf-8');
      this.log(`su -c kill ${processes[0].PID} ret: ${txt}`);
      return true;
    }
    return false;
  }

  async avion(): Promise<void> {
    this.log('mode avion');
    await this.client.extra.airPlainMode(false, 200);
    await this.back();
  }

  private async getTouchScreenSize(scrcpy: Scrcpy, percent: boolean): Promise<{ width: number; height: number }> {
    if (percent) {
      if (this.scrcpyDims && this.scrcpyDims.width > 0 && this.scrcpyDims.height > 0) {
        return this.scrcpyDims;
      }
      const [width, height] = await Promise.all([scrcpy.width, scrcpy.height]);
      return { width, height };
    }
    return this.getSize();
  }

  public async touchDown(x: number, y: number, percent = false): Promise<void> {
    if (!this.mode.USE_scrcpy) {
      throw Error('touchDown requires USE_scrcpy');
    }
    const scrcpy = await this.getScrcpy();
    await this.queueEvent(async () => {
      const { width, height } = await this.getTouchScreenSize(scrcpy, percent);
      const screenSize = { x: width, y: height };
      const px = percent ? (x * width) | 0 : x | 0;
      const py = percent ? (y * height) | 0 : y | 0;
      return scrcpy.injectTouchEvent(
        MotionEventMap.ACTION_DOWN,
        pointerId,
        { x: px, y: py },
        screenSize,
        0xffff,
        MotionEventMap.BUTTON_PRIMARY,
        MotionEventMap.BUTTON_PRIMARY,
      );
    }, 'scrcpy touchDown');
  }

  public async touchMove(x: number, y: number, percent = false): Promise<void> {
    if (!this.mode.USE_scrcpy) {
      throw Error('touchMove requires USE_scrcpy');
    }
    const scrcpy = await this.getScrcpy();
    await this.queueEvent(async () => {
      const { width, height } = await this.getTouchScreenSize(scrcpy, percent);
      const screenSize = { x: width, y: height };
      const px = percent ? (x * width) | 0 : x | 0;
      const py = percent ? (y * height) | 0 : y | 0;
      return scrcpy.injectTouchEvent(
        MotionEventMap.ACTION_MOVE,
        pointerId,
        { x: px, y: py },
        screenSize,
        0xffff,
        MotionEventMap.BUTTON_PRIMARY,
        MotionEventMap.BUTTON_PRIMARY,
      );
    }, 'scrcpy touchMove');
  }

  public async touchUp(x: number, y: number, percent = false): Promise<void> {
    if (!this.mode.USE_scrcpy) {
      throw Error('touchUp requires USE_scrcpy');
    }
    const scrcpy = await this.getScrcpy();
    await this.queueEvent(async () => {
      const { width, height } = await this.getTouchScreenSize(scrcpy, percent);
      const screenSize = { x: width, y: height };
      const px = percent ? (x * width) | 0 : x | 0;
      const py = percent ? (y * height) | 0 : y | 0;
      return scrcpy.injectTouchEvent(MotionEventMap.ACTION_UP, pointerId, { x: px, y: py }, screenSize, 0x0, MotionEventMap.BUTTON_PRIMARY, 0x0);
    }, 'scrcpy touchUp');
  }

  public async scroll(px: number, py: number, hScroll: number, vScroll: number): Promise<void> {
    if (!this.mode.USE_scrcpy) return;
    const scrcpy = await this.getScrcpy();
    await this.queueEvent(async () => {
      const { width, height } = await this.getTouchScreenSize(scrcpy, true);
      const x = (px * width) | 0;
      const y = (py * height) | 0;
      await scrcpy.injectScrollEvent({ x, y }, { x: width, y: height }, hScroll, vScroll);
    }, 'scrcpy scroll');
  }

  tap(x: number, y: number): Promise<void> {
    return this.swipe(x, y, x, y, 10);
  }

  tapPercent(x: number, y: number): Promise<void> {
    return this.swipePercent(x, y, x, y, 10);
  }

  async swipePercent(px1: number, py1: number, px2: number, py2: number, durration: number): Promise<void> {
    await this.assertOnline();
    const { width, height } = await this.getSize();
    let x1 = px1 * width;
    let y1 = py1 * height;
    let x2 = px2 * width;
    let y2 = py2 * height;

    const dx = x2 - x1;
    const dy = y2 - y1;

    y1 = Math.floor(y1);
    y2 = Math.floor(y2);

    x1 = Math.floor(x1);
    x2 = Math.floor(x2);
    durration = Math.round(durration);
    if (x1 == x2 && y1 == y2) {
      this.emit('tap', { x: x1, y: y1, durration });
    } else {
      this.emit('swipe', { x1, y1, x2, y2, durration });
    }

    if (this.mode.USE_scrcpy) {
      const start = Date.now();
      let now = start;
      const end = start + durration;
      const position = { x: x1, y: y1 };
      await this.touchDown(position.x, position.y);
      if (dx == 0 && dy == 0) {
        await Utils.delay(durration);
      } else {
        while (now < end) {
          await Utils.delay(8);
          now = Date.now();
          let timeRatio = (now - start) / durration;
          if (timeRatio > 1) timeRatio = 1;
          const nextX = (x1 + dx * timeRatio) | 0;
          const nextY = (y1 + dy * timeRatio) | 0;
          if (position.x != nextX || position.y != nextY) {
            position.x = nextX;
            position.y = nextY;
            await this.touchMove(position.x, position.y);
          }
        }
      }
      await this.touchUp(position.x, position.y);
    } else {
      const cmd = `input swipe ${x1} ${y1} ${x2} ${y2} ${durration}`;
      await this.queueEvent(async () => {
        await this.client.execOut(cmd);
      }, 'cmd');
    }
  }

  // # Swipe X1 Y1 X2 Y2 [duration(ms)]:
  async swipe_menu_on(): Promise<void> {
    await this.swipePercent(0.3, 0.01, 0.3, 0.6, 200);
    // await this.shell('input swipe 300 20 300 1450 200');
  }
  // # Swipe X1 Y1 X2 Y2 [duration(ms)]:
  async swipe_menu_off(): Promise<void> {
    await this.swipePercent(0.3, 0.1, 0.3, 0, 200);
    // await this.shell('input swipe 300 1450 300 300 20');
  }

  private async scollDown(cnt: number, sleep = 1.5): Promise<void> {
    logAction(this.serial, 'scollDown');
    await this.swipePercent(0.5, 0.66, 0.5, 0.59 - 0.12 * cnt, 80);
    await Utils.delay(sleep * 1000); /* was 1 sec */
  }

  /**
   *
   * @param entryPoint
   * am start -W -n com.linuxjet.apps.ChromeUA/.MainActivity
   * am start -W -n com.rosteam.gpsemulator/.MainActivity
   * am start -W -n com.google.android.apps.messaging/.ui.ConversationListActivity
   * am start -W -n com.playgendary.tom/com.lllibset.LLActivity.LLActivity
   */
  async startApplication(entryPoint: string) {
    await this.shell(`am start -W -n ${entryPoint}`);
    // dumpsys activity broadcasts |grep -iE ".+\.[0-9A-Z_\-]+:$" |sort
    // pm list packages
    // pm list packages -3
    // dumpsys package | grep -Eo "^[[:space:]]+[0-9a-f]+[[:space:]]+com.google.android.apps.messaging/[^[:space:]]+" | grep -oE "[^[:space:]]+$" | sort -u
    // dumpsys package | grep -Eo "^[[:space:]]+[0-9a-f]+[[:space:]]+com.playgendary.tom/[^[:space:]]+" | grep -oE "[^[:space:]]+$" | sort -u
    // dumpsys package | grep -Eo "^[[:space:]]+[0-9a-f]+[[:space:]]+com.android.chrome/[^[:space:]]+" | grep -oE "[^[:space:]]+$" | sort -u
    // adb shell dumpsys package com.android.chrome | grep versionName
  }

  async shell(command: string): Promise<string> {
    await this.assertOnline();
    try {
      const resp = await this.client.execOut(command, 'utf8');
      return resp;
    } catch (e) {
      await this.assertOnline(e as Error);
      throw e;
    }
  }
  assertOnline(e?: Error): void {
    if (e) {
      const message: string = e.message;
      if (message && message.endsWith("not found'")) {
        this.offline = Date.now() + 30_000;
      } else if (message && message.includes("device offline'")) {
        this.offline = Date.now() + 30_000;
      }
    }
    if (this.isOffline()) {
      // TODO ENABLE next line AFTER commit
      // await this.close()
      throw new NotFoundException(`Device '${this.client.serial}' is offline now.`);
    }
  }

  public async doText(text: string): Promise<void> {
    if (this.mode.USE_scrcpy) {
      const scrcpy = await this.getScrcpy();
      await this.queueEvent(() => scrcpy.injectText(text), 'scrcpy doText');
    } else {
      const escape = text.replace(/'/g, "\\'");
      await this.queueEvent(() => this.shell(`input keyboard text '${escape}'`), 'shell doText');
    }
  }

  async pastText(text: string): Promise<void> {
    if (this.mode.USE_scrcpy) {
      try {
        const scrcpy = await this.getScrcpy();
        await this.queueEvent(() => scrcpy.setClipboard(text), 'scrcpy pastText');
      } catch (e) {
        if (e instanceof Error && e.message === 'write after end') {
          await this.stopScrcpy();
        }
        throw e;
      }
    } else {
      await this.doText(text);
    }
  }

  async getClipboard(): Promise<string> {
    const scrcpy = await this.getScrcpy();
    return scrcpy.getClipboard();
  }

  async expandNotifications(): Promise<void> {
    const scrcpy = await this.getScrcpy();
    await this.queueEvent(() => scrcpy.expandNotificationPanel(), 'scrcpy expandNotificationPanel');
  }

  async collapsePanels(): Promise<void> {
    const scrcpy = await this.getScrcpy();
    await this.queueEvent(() => scrcpy.collapsePanels(), 'scrcpy collapsePanels');
  }

  async rotateDevice(): Promise<void> {
    const scrcpy = await this.getScrcpy();
    await this.queueEvent(() => scrcpy.rotateDevice(), 'scrcpy rotateDevice');
  }

  async setScreenPowerMode(on: boolean): Promise<void> {
    const scrcpy = await this.getScrcpy();
    await this.queueEvent(() => scrcpy.setScreenPowerMode(on), 'scrcpy setScreenPowerMode');
  }

  // async adbclipboardPast(text: string): Promise<void> {
  // await this.enableClipboard();
  // const escape = encodeURIComponent(text.replace(/'/g, "'"));
  // await this.shell(`am broadcast -n ch.pete.adbclipboard/.WriteReceiver -e text '${escape}'`);
  // await this.keyCode(KeyCodes.KEYCODE_PASTE);
  //}

  async write(text: string, delay?: number): Promise<void> {
    try {
      delay = delay ?? 0.001;
      if (delay < 0) {
        await this.doText(text);
        return;
      }
      for (const key of text) {
        await this.doText(key);
        if (delay) await Utils.delay(1000 * delay);
      }
    } catch (e) {
      if (e instanceof Error) {
        if (e.message === 'write after end') {
          await this.stopScrcpy();
        }
      }
      throw e;
    }
  }
  public async ensureCapture(): Promise<Minicap | Scrcpy | undefined> {
    if (this.mode.USE_minicap) {
      return await this.getMinicap();
    }
    if (this.mode.USE_scrcpy) {
      return await this.getScrcpy();
    }
  }

  async getIphonesubinfo(id: number): Promise<string> {
    await this.assertOnline();
    const buf = await this.client.callServiceRaw('iphonesubinfo', id);
    return buf.readString() ?? '';
  }

  async swipe(x1: number, y1: number, x2: number, y2: number, durration: number): Promise<void> {
    const { width, height } = await this.getSize();
    return this.swipePercent(x1 / width, y1 / height, x2 / width, y2 / height, durration);
  }

  async getProps(maxAge = 1000): Promise<Record<string, string>> {
    const now = Date.now();
    const age = now - this.propsTime;
    if (this.props && age < maxAge) return this.props;
    await this.assertOnline();
    this.propsTime = now;
    this.props = this.client
      .getProperties()
      .then((props) => {
        this.hostname = props['net.hostname'];
        if (!this.hostname) this.hostname = props['ro.boot.hwname'];
        return props;
      })
      .catch((e) => {
        this.assertOnline(e);
        return e;
      });
    return this.props;
  }

  _lastCaptureJpg?: Buffer;
  _lastCapturePng?: PngScreenShot;
  lastCaptureDate = 0; // 01/01/1970
  /**
   * return a PNG
   */
  async captureJpeg(): Promise<{ png: Buffer }> {
    if (this.mode.USE_minicap) {
      try {
        await this.getMinicap();
        let pass = 0;
        while (!this._lastCaptureJpg) {
          if (pass++ > 5) throw new Error('miniCap is not ready');
          await Utils.delay(300);
        }
        return { png: this._lastCaptureJpg };
      } catch (e) {
        this.log(`Minicap unavailable (${(e as Error).message}), falling back to screencap PNG`);
      }
    }
    const { png } = await this.capturePng(300);
    return { png };
  }

  private newCapturePng(): Promise<PngScreenShot> {
    this.pastPng = new PngScreenShot(this.client).capture();
    this.pastPng.then(
      (cap) => (this._lastCapturePng = cap),
      (e) => {
        console.error(`CapturePng capture failed once on ${this.#serial}, ${e}`);
      },
    );
    return this.pastPng;
  }

  pastPng: Promise<PngScreenShot> | null = null;
  public async capturePng(maxAge = 0): Promise<PngScreenShot> {
    // first call
    if (!this.pastPng) {
      return this.newCapturePng();
    }
    // resolving previous call
    if (!(await isPromiseResolved(this.pastPng))) return this.pastPng;
    // do not accepts previous value
    if (maxAge === 0) {
      return this.newCapturePng();
    }
    // check date for expiration
    const current = await this.pastPng;
    if (current.age > maxAge) {
      return this.newCapturePng();
    }
    return this.pastPng;
  }

  async savePng(file: string, data?: Buffer): Promise<void> {
    //let T1 = Date.now();
    if (!data) {
      const tmp = await this.captureJpeg(); // : Promise<{png: Buffer, mat: Mat}> {
      data = tmp.png;
    }
    //T1 = Date.now() - T1
    //console.log(`capture done in ${(T1 / 1000).toFixed(1)} Sec`)
    await fs.promises.writeFile(file, data, { encoding: 'binary' });
    //return T1;
  }
  async doKeyEvent(req: KeyEventRequest): Promise<void> {
    if (this.mode.USE_scrcpy) {
      const scrcpy = await this.getScrcpy();
      await this.queueEvent(async () => {
        const keyCode: KeyCodes = req.keyCode;
        const repeatCount = 0;
        const metaState = 0;
        if (req.event === KeyEventAction.PRESS) {
          await scrcpy.injectKeycodeEvent(MotionEventMap.ACTION_DOWN, keyCode, repeatCount, metaState);
          await Utils.delay(25);
          await scrcpy.injectKeycodeEvent(MotionEventMap.ACTION_UP, keyCode, repeatCount, metaState);
          return;
        }
        const action: MotionEvent = req.event === KeyEventAction.DOWN ? MotionEventMap.ACTION_DOWN : MotionEventMap.ACTION_UP;
        await scrcpy.injectKeycodeEvent(action, keyCode, repeatCount, metaState);
      }, `scrcpy doKeyEvent ${req.event}`);
    } else {
      await this.queueEvent(() => this.shell(`input keyevent ${req.keyCode}`), `shell doKeyEvent ${req.keyCode}`);
    }
  }

  async keyCode(key: KeyCodes, delay = 10): Promise<string> {
    if (this.mode.USE_scrcpy) {
      const scrcpy = await this.getScrcpy();
      await this.queueEvent(async () => {
        try {
          await scrcpy.injectKeycodeEvent(MotionEventMap.ACTION_DOWN, key, 0, 0);
          await Utils.delay(delay);
          await scrcpy.injectKeycodeEvent(MotionEventMap.ACTION_UP, key, 0, 0);
        } catch (e) {
          if (e instanceof Error && e.message === 'write after end') {
            await this.stopScrcpy();
          }
          this.assertOnline(e as Error);
          throw e;
        }
      }, `scrcpy keyCode ${key}`);
    } else {
      await this.queueEvent(() => {
        return this.shell(`input keyevent ${key}`);
      }, `shell keyCode ${key}`);
    }
    return '';
  }

  async getSettings(namespace: 'system'): Promise<{ [key in SettingsSystemKey]: string }>;
  async getSettings(namespace: 'secure'): Promise<{ [key in SettingsSecureKey]: string }>;
  async getSettings(namespace: 'global'): Promise<{ [key in SettingsGlobalKey]: string }>;
  async getSettings(namespace: Namespace): Promise<{ [key in SettingsKey]: string }> {
    const resp = await this.shell(`settings list ${namespace}`);
    const settings = {} as { [key in SettingsKey]: string };
    resp.split(/[\r\n]+/).forEach((line) => {
      const m = line.match(/([^=]+)=(.*)/);
      if (m) {
        settings[m[1] as SettingsKey] = m[2];
      }
    });
    return settings;
  }

  getSetting(namespace: 'system', key: SettingsSystemKey): Promise<string>;
  getSetting(namespace: 'secure', key: SettingsSecureKey): Promise<string>;
  getSetting(namespace: 'global', key: SettingsGlobalKey): Promise<string>;
  getSetting(namespace: Namespace, key: SettingsKey): Promise<string> {
    return this.shell(`settings get ${namespace} ${key}`);
  }

  setSetting(namespace: 'system', key: SettingsSystemKey, value: string): Promise<string>;
  setSetting(namespace: 'secure', key: SettingsSecureKey, value: string): Promise<string>;
  setSetting(namespace: 'global', key: SettingsGlobalKey, value: string): Promise<string>;
  setSetting(namespace: Namespace, key: SettingsKey, value: string): Promise<string> {
    return this.shell(`settings put ${namespace} ${key} "${value.replace(/"/g, '\\"')}"`);
  }

  home(): Promise<string> {
    return this.keyCode(KeyCodesMap.KEYCODE_HOME);
    //this.client.transport(this.serial)
    //.then((transport) => new ShellCommand(transport).execute(command))
    //.nodeify(callback);
    // const resp = await this.client.shell(this.serial, 'input keyevent KEYCODE_HOME');
    // await streamToString(resp);
  }

  back(): Promise<string> {
    return this.keyCode(KeyCodesMap.KEYCODE_BACK);
    // const resp = await this.client.shell(this.serial, 'input keyevent KEYCODE_BACK');
    // await streamToString(resp);
  }

  //
  clear(pkag: string): Promise<boolean> {
    return this.client.clear(pkag);
  }

  async getSize(): Promise<{ width: number; height: number }> {
    if (!this.size) {
      await this.assertOnline();
      try {
        const resp = await this.client.shell('wm size');
        const str = (await Utils.readAll(resp)).toString('utf-8');
        const overrideMatch = str.match(/Override size:\s*(\d+)x(\d+)/i);
        const m = overrideMatch || str.match(/(\d+)x(\d+)/);
        if (m) {
          this.size = { width: Number(m[1]), height: Number(m[2]) };
          return this.size;
        }
      } catch {
        // fallback to scrcpy dimensions if wm size fails
      }
      if (this.mode.USE_scrcpy) {
        const scrcpy = await this.getScrcpy();
        const width = await scrcpy.width;
        const height = await scrcpy.height;
        this.size = { width, height };
      } else {
        throw Error('can not get device size info');
      }
    }
    return this.size;
  }

  isOffline(): boolean {
    if (!this.offline) {
      return false;
    }
    if (this.offline < Date.now()) {
      this.offline = 0;
      return false;
    }
    return true;
  }
  public async close(cause: string) {
    if (!this.closed) {
      this.log(`closing phone caused by: ${cause}`);
      this.closed = true;
    }
    if (this._scrcpy) {
      this.log('Closing scrcpy services');
      try {
        const scpy = await this._scrcpy;
        scpy.stop();
      } catch {
        // ignore
      }
      this._scrcpy = undefined;
    }
    if (this._minicap) {
      this.log('Closing minicap services');
      try {
        const minicap = await this._minicap;
        minicap.stop();
      } catch {
        // ignore
      }
      this._minicap = undefined;
    }
    this.emit('disconnect', cause);
  }

  async initPhoneCtrl(maxTime = 2000): Promise<this> {
    await pto(this.getProps(), maxTime, `Phone is crashed, can not get props in ${maxTime}ms`);
    if (PRELOAD_SERVICES) {
      let action = 'init Phone Ctrl:';
      if (this.mode.USE_minicap) action += ' minicap';
      if (this.mode.USE_scrcpy) action += ' scrcpy';
      this.log(action);
      if (this.mode.USE_minicap) {
        await this.getMinicap();
      }
      if (this.mode.USE_scrcpy) {
        await this.getScrcpy();
      }
      this.log('All Services initialized');
    }
    return this;
  }

  public async stopScrcpy(): Promise<void> {
    if (this._scrcpy) {
      const scrcpy = await this._scrcpy;
      scrcpy.stop();
      this._scrcpy = undefined;
      this.scrcpyDims = undefined;
    }
  }

  public getCaputeMode(): 'minicap' | 'scrcpy' | 'screencap' {
    if (this.mode.USE_scrcpy) {
      return 'scrcpy';
    }
    if (this.mode.USE_minicap) {
      return 'minicap';
    }
    return 'screencap';
  }

  public async getScrcpy(option?: Partial<ScrcpyOptions>): Promise<Scrcpy> {
    await this.assertOnline();
    if (this.closed) throw Error('getScrcpy: Phone is closed');
    if (!this._scrcpy) {
      this._scrcpy = this.getNewScrcpy(option).catch((err) => {
        this._scrcpy = undefined;
        this.scrcpyDims = undefined;
        throw Error(`getScrcpy failed on ${this.serial}: ${(err as Error).message || err}`);
      });
    }
    return this._scrcpy;
  }

  private async getNewScrcpy(option?: Partial<ScrcpyOptions>): Promise<Scrcpy> {
    const mergedOptions: Partial<ScrcpyOptions> = {
      ...this.mode.USE_scrcpy,
      ...option,
    };
    this.log('Loading scrcpy ' + JSON.stringify(mergedOptions));
    this.log(`${pc.green('init')} scrcpy for ${this.client.serial}`);
    const scrcpy = this.client.scrcpy(mergedOptions);
    scrcpy.on('codec', ({ width, height }) => {
      this.scrcpyDims = { width, height };
      this.size = undefined;
    });
    scrcpy.on('error', (err) => {
      this.log(`scrcpy error: ${err.message}`);
    });
    await scrcpy.start();
    const [w, h] = await Promise.all([scrcpy.width, scrcpy.height]);
    this.scrcpyDims = { width: w, height: h };
    await pto(scrcpy.firstFrame, 2500).catch(() => undefined);
    scrcpy.on('disconnect', () => {
      this._scrcpy = undefined;
      this.scrcpyDims = undefined;
    });
    return scrcpy;
  }

  /**
   * get a minicap Promise that resolved after first screen shoot
   * the promise is reset on error.
   */
  public async getMinicap(): Promise<Minicap> {
    await this.assertOnline();
    if (this.closed) throw Error('getMinicap Phone is closed');
    if (!this._minicap) {
      this._minicap = this.getNewMinicap().catch((e) => {
        this._minicap = undefined;
        throw Error(`failed to start Minicap on ${this.serial} Err:${e}`);
      });
    }
    return this._minicap;
  }

  /**
   * @returns return a Minicap promise that get resolve after first screenshoot
   */
  private async getNewMinicap(): Promise<Minicap> {
    const options = this.mode.USE_minicap;
    const t0 = Date.now();
    const minicap = this.client.minicap(options);
    minicap.on('data', (data: Buffer) => {
      this._lastCaptureJpg = data;
      this.emit('jpeg', data);
    });
    minicap.once('disconnect', (cause: string) => {
      this.log(`minicap disconnected: ${cause}`);
      this._minicap = undefined;
    });
    await pto(minicap.start(), 10000, `minicap.start on ${this.serial} take more that 10 sec`);
    this.log('minicap startd Ok need a screenshot');
    await pto(minicap.firstFrame, 10000, `minicap.firstFrame on ${this.serial} take more that 10 sec`);
    this.log(`first screen capture after ${Date.now() - t0}ms`);
    this.log(`INIT Minicap for ${this.client.serial} done in ${Date.now() - t0}ms`);
    return minicap;
  }
}
