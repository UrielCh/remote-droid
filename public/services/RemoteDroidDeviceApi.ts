import { type KeyCodes } from './KeyCodes.js';
import { RemoteDeviceWs, type RemoteDeviceWsOptions } from './RemoteDeviceWs.js';
import { ApiHttpError, parseApiResponse } from './RemoteDroidApi.js';

export interface CDPListItem {
  description: string;
  devtoolsFrontendUrl?: string;
  id: string;
  title: string;
  type: 'page' | 'background_page' | 'worker' | 'iframe' | string;
  url: string;
  webSocketDebuggerUrl?: string;
}

export type OnOffMode = 'on' | 'off' | 'toggleOn' | 'toggleOff';
export type RebootMode = 'system' | 'bootloader' | 'recovery' | 'sideload' | 'fastboot';
export type SettingsNamespace = 'system' | 'secure' | 'global';

export type TapPayload = {
  x?: number;
  y?: number;
  px?: number;
  py?: number;
  durartion?: number;
};

export type SwipePayload = {
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  px1?: number;
  py1?: number;
  px2?: number;
  py2?: number;
  durartion?: number;
};

export type StartActivityPayload = {
  user?: number;
  action?: string;
  data?: string;
  mimeType?: string;
  category?: string | string[];
  component?: string;
  args?: string | string[];
};

export type ProcessEntry = {
  USER?: string;
  PID?: number;
  PPID?: number;
  VSZ?: number;
  RSS?: number;
  WCHAN?: string;
  ADDR?: string;
  S?: string;
  NAME?: string;
};

export type DeviceFileItem = {
  name: string;
  path: string;
  isDirectory: boolean;
  isSymbolicLink: boolean;
  size: number;
  mtime: string;
  mode: number;
};

export type SmsItem = {
  _id: number;
  address: number | string;
  body: string;
  creator?: string;
  date: number;
  date_sent?: number;
  read?: number;
  seen?: number;
  status?: number;
  subject?: string;
  thread_id?: number;
  type?: number;
};

export class RemoteDroidDeviceApi {
  private readonly headers: Record<string, string>;
  public readonly baseUrl: string;
  public readonly serial: string;
  private readonly token?: string;

  constructor(apiBaseUrl: string, serial: string, token?: string) {
    const cleanBase = apiBaseUrl.replace(/\/+$/, '');
    this.serial = serial;
    this.token = token?.trim() || undefined;
    this.baseUrl = `${cleanBase}/device/${encodeURIComponent(serial)}/`;
    this.headers = {};
    if (this.token) {
      this.headers.Authorization = `Bearer ${this.token}`;
    }
  }

  private jsonHeaders(): Record<string, string> {
    return {
      ...this.headers,
      'Content-Type': 'application/json',
    };
  }

  createDeviceWs(options?: Omit<RemoteDeviceWsOptions, 'token'>): RemoteDeviceWs {
    return new RemoteDeviceWs(this.baseUrl, { ...options, token: this.token });
  }

  get remoteDeviceWs(): RemoteDeviceWs {
    return this.createDeviceWs();
  }

  // Screen & display
  async getScreenSize(): Promise<{ width: number; height: number }> {
    const url = new URL('screen-size', this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse<{ width: number; height: number }>(res);
  }

  async captureScreenBlob(
    format: 'png' | 'jpeg' | 'webp',
    options?: { scall?: number; width?: number; quality?: number; maxAge?: number; reload?: boolean },
  ): Promise<Blob> {
    const url = new URL(format, this.baseUrl);
    if (options?.scall !== undefined) url.searchParams.set('scall', String(options.scall));
    if (options?.width !== undefined) url.searchParams.set('width', String(options.width));
    if (format !== 'png') {
      if (options?.quality !== undefined) url.searchParams.set('quality', String(options.quality));
      if (options?.reload !== undefined) url.searchParams.set('reload', String(options.reload));
    } else if (options?.maxAge !== undefined) {
      url.searchParams.set('maxAge', String(options.maxAge));
    }
    const res = await fetch(url, { headers: this.headers });
    if (!res.ok) {
      throw new ApiHttpError(res.status, `Screenshot (${format}) failed: ${res.statusText || res.status}`);
    }
    return res.blob();
  }

  // Input: touch, swipe, keys, text, clipboard
  async tap(payload: TapPayload): Promise<void> {
    const url = new URL('tap', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify(payload),
    });
    await parseApiResponse<unknown>(res);
  }

  async swipe(payload: SwipePayload): Promise<void> {
    const url = new URL('swipe', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify(payload),
    });
    await parseApiResponse<unknown>(res);
  }

  async pressKey(key: KeyCodes | number): Promise<void> {
    const url = new URL(`press/${key}`, this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.headers,
    });
    await parseApiResponse<unknown>(res);
  }

  async writeText(text: string, delay = 0): Promise<boolean> {
    const url = new URL('text', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify({ text, delay }),
    });
    return parseApiResponse<boolean>(res);
  }

  async pasteClipboard(text: string): Promise<void> {
    const url = new URL('past', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify({ text }),
    });
    await parseApiResponse<unknown>(res);
  }

  async getClipboard(): Promise<{ text: string }> {
    const url = new URL('clipboard', this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse<{ text: string }>(res);
  }

  async rotateDevice(): Promise<boolean> {
    const url = new URL('rotate', this.baseUrl);
    const res = await fetch(url, { method: 'POST', headers: this.headers });
    return parseApiResponse<boolean>(res);
  }

  async setNotificationPanel(open: boolean): Promise<boolean> {
    const url = new URL('notifications', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify({ open }),
    });
    return parseApiResponse<boolean>(res);
  }

  async setScreenPower(on: boolean): Promise<boolean> {
    const url = new URL('screen-power', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify({ on }),
    });
    return parseApiResponse<boolean>(res);
  }

  // Connectivity & power
  async setConnectivity(target: 'wifi' | 'data' | 'airplane', mode: OnOffMode): Promise<unknown> {
    const url = new URL(target, this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify({ mode }),
    });
    return parseApiResponse<unknown>(res);
  }

  async reboot(type: RebootMode = 'system'): Promise<void> {
    const url = new URL('reboot', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify({ type }),
    });
    await parseApiResponse<unknown>(res);
  }

  // Shell, processes, cmd services
  async execOut(command: string, sudo = false): Promise<string> {
    const url = new URL('exec-out', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify({ command, sudo }),
    });
    const out = await parseApiResponse<string>(res);
    return typeof out === 'string' ? out : JSON.stringify(out, null, 2);
  }

  async getProcesses(): Promise<ProcessEntry[]> {
    const url = new URL('ps', this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse<ProcessEntry[]>(res);
  }

  async getCmdServices(): Promise<string[]> {
    const url = new URL('cmd', this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const list = await parseApiResponse<string[]>(res);
    return list.filter(Boolean);
  }

  // System properties & Android settings
  async getProps(prefixs?: string, maxAge?: number): Promise<Record<string, string>> {
    const url = new URL('props', this.baseUrl);
    if (prefixs) url.searchParams.set('prefix', prefixs);
    if (maxAge !== undefined) url.searchParams.set('maxAge', String(maxAge));
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse<Record<string, string>>(res);
  }

  async getSettings(namespace: SettingsNamespace): Promise<Record<string, string>> {
    const url = new URL(`settings/${namespace}`, this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse<Record<string, string>>(res);
  }

  async setSetting(namespace: SettingsNamespace, key: string, value: string): Promise<{ key: string; value: string }> {
    const url = new URL(`settings/${namespace}/${encodeURIComponent(key)}`, this.baseUrl);
    const res = await fetch(url, {
      method: 'PUT',
      headers: this.jsonHeaders(),
      body: JSON.stringify({ value }),
    });
    return parseApiResponse<{ key: string; value: string }>(res);
  }

  // Packages, APKs, & Activities
  async getPackages(): Promise<string[]> {
    const url = new URL('packages', this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const list = await parseApiResponse<string[]>(res);
    return [...list].filter(Boolean).sort((a, b) => a.localeCompare(b));
  }

  async getCmdPackages(): Promise<string[]> {
    const url = new URL('cmd/package/list/packages', this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const list = await parseApiResponse<string[]>(res);
    return [...list].filter(Boolean).sort((a, b) => a.localeCompare(b));
  }

  async launchPackage(pkg: string): Promise<{ launched: boolean; output: string }> {
    const url = new URL(`launch/${encodeURIComponent(pkg)}`, this.baseUrl);
    const res = await fetch(url, { method: 'POST', headers: this.headers });
    return parseApiResponse<{ launched: boolean; output: string }>(res);
  }

  async forceStopPackage(pkg: string): Promise<boolean> {
    const url = new URL(`force-stop/${encodeURIComponent(pkg)}`, this.baseUrl);
    const res = await fetch(url, { method: 'POST', headers: this.headers });
    return parseApiResponse<boolean>(res);
  }

  async clearPackage(pkg: string): Promise<boolean> {
    const url = new URL(`clear/${encodeURIComponent(pkg)}`, this.baseUrl);
    const res = await fetch(url, { method: 'POST', headers: this.headers });
    return parseApiResponse<boolean>(res);
  }

  async uninstallPackage(pkg: string): Promise<boolean> {
    const url = new URL(`package/${encodeURIComponent(pkg)}`, this.baseUrl);
    const res = await fetch(url, { method: 'DELETE', headers: this.headers });
    return parseApiResponse<boolean>(res);
  }

  async installApkByUrl(link: string): Promise<boolean> {
    const url = new URL('install', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify({ link }),
    });
    return parseApiResponse<boolean>(res);
  }

  async installApkFile(file: File | Blob): Promise<boolean> {
    const url = new URL('install-apk', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        ...this.headers,
        'Content-Type': 'application/vnd.android.package-archive',
      },
      body: file,
    });
    return parseApiResponse<boolean>(res);
  }

  async startActivity(payload: StartActivityPayload): Promise<boolean> {
    const url = new URL('start-activity', this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.jsonHeaders(),
      body: JSON.stringify(payload),
    });
    return parseApiResponse<boolean>(res);
  }

  // Dumpsys
  async listDumpsysSections(): Promise<string[]> {
    const url = new URL('dumpsys', this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const list = await parseApiResponse<string[]>(res);
    return [...list].filter(Boolean).sort((a, b) => a.localeCompare(b));
  }

  async getDumpsys(type: string, extra?: string, grep?: string): Promise<string> {
    const encodedType = encodeURIComponent(type.trim());
    const path = extra?.trim() ? `dumpsys/${encodedType}/${encodeURIComponent(extra.trim())}` : `dumpsys/${encodedType}`;
    const url = new URL(path, this.baseUrl);
    if (grep?.trim()) {
      url.searchParams.set('grep', grep.trim());
    }
    const res = await fetch(url, { headers: this.headers });
    const out = await parseApiResponse<string>(res);
    return typeof out === 'string' ? out : JSON.stringify(out, null, 2);
  }

  // Filesystem
  async listFiles(dirPath = '/sdcard'): Promise<DeviceFileItem[]> {
    const url = new URL('files', this.baseUrl);
    url.searchParams.set('path', dirPath);
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse<DeviceFileItem[]>(res);
  }

  async downloadFileBlob(filePath: string): Promise<Blob> {
    const url = new URL('files/download', this.baseUrl);
    url.searchParams.set('path', filePath);
    const res = await fetch(url, { headers: this.headers });
    if (!res.ok) {
      throw new ApiHttpError(res.status, `Download failed: ${res.statusText || res.status}`);
    }
    return res.blob();
  }

  async uploadFile(destPath: string, file: File | Blob): Promise<boolean> {
    const url = new URL('files/upload', this.baseUrl);
    url.searchParams.set('path', destPath);
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        ...this.headers,
        'Content-Type': 'application/octet-stream',
      },
      body: file,
    });
    return parseApiResponse<boolean>(res);
  }

  async deleteFile(targetPath: string): Promise<boolean> {
    const url = new URL('files', this.baseUrl);
    url.searchParams.set('path', targetPath);
    const res = await fetch(url, { method: 'DELETE', headers: this.headers });
    return parseApiResponse<boolean>(res);
  }

  // SMS, PhoneSubInfo, & Logs
  async getSms(from?: string): Promise<SmsItem[]> {
    const url = new URL('SMS', this.baseUrl);
    if (from?.trim()) url.searchParams.set('from', from.trim());
    const res = await fetch(url, { headers: this.headers });
    return parseApiResponse<SmsItem[]>(res);
  }

  async deleteSms(id: number): Promise<boolean> {
    const url = new URL(`SMS/${id}`, this.baseUrl);
    const res = await fetch(url, { method: 'DELETE', headers: this.headers });
    return parseApiResponse<boolean>(res);
  }

  async getPhoneSubInfo(id: number): Promise<string> {
    const url = new URL(`phonesubinfo/${id}`, this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const out = await parseApiResponse<string>(res);
    return typeof out === 'string' ? out : JSON.stringify(out);
  }

  async getLogs(size = 50000): Promise<string> {
    const url = new URL('log', this.baseUrl);
    url.searchParams.set('size', String(size));
    const res = await fetch(url, { headers: this.headers });
    const out = await parseApiResponse<string>(res);
    return typeof out === 'string' ? out : JSON.stringify(out, null, 2);
  }

  // Port forwarding & Chrome DevTools Protocol (CDP)
  async forwardGet(remote: string, path: string): Promise<{ status: number; contentType: string; body: string }> {
    const cleanRemote = encodeURIComponent(remote.trim());
    const cleanPath = path.replace(/^\/+/, '');
    const url = new URL(`fw/${cleanRemote}/${cleanPath}`, this.baseUrl);
    const res = await fetch(url, { headers: this.headers });
    const contentType = res.headers.get('content-type') || 'text/plain';
    const body = await res.text();
    return { status: res.status, contentType, body };
  }

  async getChromeVersion(): Promise<string> {
    try {
      const text = await this.getDumpsys('package', 'com.android.chrome', 'versionName');
      const versions = text
        .replace(/versionName=/g, '')
        .split(/[\r\n]/g)
        .map((a) => a.trim())
        .filter(Boolean);
      versions.sort((a, b) => Number(b.split('.')[0]) - Number(a.split('.')[0]));
      return versions[0] || '';
    } catch {
      return '';
    }
  }

  async getCdpJson(socketName = 'localabstract:chrome_devtools_remote'): Promise<CDPListItem[]> {
    const url = new URL(`fw/${encodeURIComponent(socketName)}/json/list`, this.baseUrl);
    const req = await fetch(url, { method: 'GET', headers: this.headers });
    return parseApiResponse<CDPListItem[]>(req);
  }

  patchWebSocketDebuggerUrl(wsUrl: string, socketName = 'localabstract:chrome_devtools_remote'): string {
    const wsUrlObj = new URL(wsUrl);
    const pathname = wsUrlObj.pathname;
    const url = new URL(`fw/${encodeURIComponent(socketName)}${pathname}`, this.baseUrl);
    url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
    return url.toString();
  }

  sendCdpCommand<T = unknown>(
    wsUrl: string,
    method: string,
    params?: Record<string, unknown>,
    socketName = 'localabstract:chrome_devtools_remote',
  ): Promise<T> {
    const tunneledUrl = this.patchWebSocketDebuggerUrl(wsUrl, socketName);
    const ws = new WebSocket(tunneledUrl);

    return new Promise<T>((resolve, reject) => {
      const timeout = setTimeout(() => {
        ws.close();
        reject(new Error('CDP command timed out after 10s'));
      }, 10000);

      ws.onopen = () => {
        if (this.token) {
          ws.send(`auth ${this.token}`);
        }
        ws.send(JSON.stringify({ id: 1, method, params: params ?? {} }));
      };

      ws.onmessage = (event) => {
        if (typeof event.data !== 'string') return;
        try {
          const message = JSON.parse(event.data) as { id?: number; result?: T; error?: { message?: string } };
          if (message.id === 1) {
            clearTimeout(timeout);
            ws.close();
            if (message.error) {
              reject(new Error(message.error.message || 'CDP error'));
            } else {
              resolve(message.result as T);
            }
          }
        } catch {
          // ignore non-JSON auth ack if any
        }
      };

      ws.onerror = () => {
        clearTimeout(timeout);
        ws.close();
        reject(new Error('Failed to connect to CDP WebSocket tunnel'));
      };
    });
  }

  async getCdpTest(wsUrl: string): Promise<string> {
    const tunneledUrl = this.patchWebSocketDebuggerUrl(wsUrl);
    const ws = new WebSocket(tunneledUrl);

    return new Promise<string>((resolve, reject) => {
      const timeout = setTimeout(() => {
        ws.close();
        reject(new Error('CDP DOM dump timed out'));
      }, 10000);

      ws.onopen = () => {
        if (this.token) {
          ws.send(`auth ${this.token}`);
        }
        ws.send(JSON.stringify({ id: 1, method: 'DOM.getDocument' }));
      };

      ws.onmessage = (event) => {
        if (typeof event.data !== 'string') return;
        try {
          const message = JSON.parse(event.data) as {
            id?: number;
            result?: { root?: { nodeId: number }; outerHTML?: string };
            error?: { message?: string };
          };
          if (message.error) {
            clearTimeout(timeout);
            ws.close();
            reject(new Error(message.error.message || 'CDP DOM error'));
            return;
          }
          if (message.id === 1 && message.result?.root) {
            const nodeId = message.result.root.nodeId;
            ws.send(JSON.stringify({ id: 2, method: 'DOM.getOuterHTML', params: { nodeId } }));
          } else if (message.id === 2 && message.result?.outerHTML !== undefined) {
            clearTimeout(timeout);
            ws.close();
            resolve(message.result.outerHTML);
          }
        } catch {
          // ignore
        }
      };

      ws.onerror = () => {
        clearTimeout(timeout);
        ws.close();
        reject(new Error('CDP WebSocket error'));
      };
    });
  }
}
