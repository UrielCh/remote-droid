import type DeviceDto from '../../src/device/dto/Device.dto.js';

export type ServerStatus = {
  nodename: string;
  version: string;
  prefix: string;
  swaggerUrl: string;
  authRequired: boolean;
  dbEnabled: boolean;
  adminTokenConfigured: boolean;
  hasUsers: boolean;
};

export type HealthCheckResult = {
  status: string;
  info?: Record<string, unknown>;
  error?: Record<string, unknown>;
  details?: Record<string, unknown>;
};

export type UserProfile = {
  entityId?: string;
  createdAt: number;
  updatedAt: number;
  email: string;
  name?: string;
  role: 'admin' | 'user' | string;
  devices: string[];
  tokens: string[];
};

export type DeviceListOptions = {
  thumbnails?: 'png' | 'jpg' | 'webp' | 'gif';
  width?: number;
  prefix?: string;
  maxAge?: number;
};

export type TrackerEvent = {
  status: 'online' | 'offline';
  id: string;
  type: 'emulator' | 'device' | 'offline' | string;
};

export class ApiHttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiHttpError';
  }
}

export async function parseApiResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let detail = response.statusText || `HTTP ${response.status}`;
    try {
      const text = await response.text();
      if (text) {
        try {
          const parsed = JSON.parse(text) as { message?: string | string[]; error?: string };
          if (Array.isArray(parsed.message)) {
            detail = parsed.message.join(', ');
          } else if (typeof parsed.message === 'string') {
            detail = parsed.message;
          } else if (typeof parsed.error === 'string') {
            detail = parsed.error;
          } else {
            detail = text;
          }
        } catch {
          detail = text;
        }
      }
    } catch {
      // ignore body read error
    }
    throw new ApiHttpError(response.status, detail);
  }
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return (await response.json()) as T;
  }
  const text = await response.text();
  try {
    return JSON.parse(text) as T;
  } catch {
    return text as unknown as T;
  }
}

export function normalizePrefix(prefix: string): string {
  if (!prefix || prefix === '/') return '';
  const withLeading = prefix.startsWith('/') ? prefix : `/${prefix}`;
  return withLeading.replace(/\/+$/, '');
}

export function readDocumentPrefix(): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const meta = document.querySelector('meta[name="rdroid-prefix"]');
  const content = meta?.getAttribute('content');
  if (content === null || content === undefined) return undefined;
  return normalizePrefix(content);
}

export class RemoteDroidApi {
  public readonly baseUrl: string;
  private cachedPrefix?: string;
  private deviceToken?: string;
  private jwtToken?: string;

  constructor(baseUrl?: string, options?: { deviceToken?: string; jwtToken?: string }) {
    if (baseUrl) {
      this.baseUrl = baseUrl.replace(/\/+$/, '');
    } else if (typeof window !== 'undefined') {
      const { protocol, host } = window.location;
      this.baseUrl = `${protocol}//${host}`;
    } else {
      this.baseUrl = 'http://localhost:3009';
    }
    this.deviceToken = options?.deviceToken;
    this.jwtToken = options?.jwtToken;
  }

  setDeviceToken(token?: string): void {
    this.deviceToken = token?.trim() || undefined;
  }

  getDeviceToken(): string | undefined {
    return this.deviceToken;
  }

  setJwtToken(token?: string): void {
    this.jwtToken = token?.trim() || undefined;
  }

  getJwtToken(): string | undefined {
    return this.jwtToken;
  }

  private getDeviceAuthHeaders(extra?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = { ...extra };
    if (this.deviceToken) {
      headers.Authorization = `Bearer ${this.deviceToken}`;
    }
    return headers;
  }

  private getJwtAuthHeaders(extra?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = { ...extra };
    if (this.jwtToken) {
      headers.Authorization = `Bearer ${this.jwtToken}`;
    }
    return headers;
  }

  async getPrefix(): Promise<string> {
    if (this.cachedPrefix !== undefined) return this.cachedPrefix;
    const metaPrefix = readDocumentPrefix();
    if (metaPrefix !== undefined) {
      this.cachedPrefix = metaPrefix;
      return this.cachedPrefix;
    }
    const candidatePrefixes: string[] = [];
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '');
      if (pathname && pathname !== '/') {
        candidatePrefixes.push(pathname);
      }
    }
    candidatePrefixes.push('');

    let lastError: unknown;
    for (const candidate of candidatePrefixes) {
      try {
        const url = new URL(`${candidate}/prefix`, this.baseUrl);
        const data = await parseApiResponse<{ prefix: string }>(await fetch(url));
        this.cachedPrefix = normalizePrefix(data.prefix);
        return this.cachedPrefix;
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError;
  }

  async getApiBaseUrl(): Promise<string> {
    const prefix = await this.getPrefix();
    return `${this.baseUrl}${prefix}`;
  }

  async getHealth(): Promise<HealthCheckResult> {
    const prefix = await this.getPrefix();
    const prefixedUrl = new URL(`${prefix}/health`, this.baseUrl);
    const res = await fetch(prefixedUrl);
    if (!res.ok && prefix) {
      const rootUrl = new URL('/health', this.baseUrl);
      return parseApiResponse<HealthCheckResult>(await fetch(rootUrl));
    }
    return parseApiResponse<HealthCheckResult>(res);
  }

  async ping(): Promise<{ reply: string; latencyMs: number }> {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/ping`, this.baseUrl);
    const start = performance.now();
    const res = await fetch(url);
    const reply = await parseApiResponse<string>(res);
    const latencyMs = Math.round(performance.now() - start);
    return { reply, latencyMs };
  }

  async getNodename(): Promise<{ nodename: string }> {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/info/nodename`, this.baseUrl);
    return parseApiResponse<{ nodename: string }>(await fetch(url));
  }

  async getServerStatus(): Promise<ServerStatus> {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/info/status`, this.baseUrl);
    return parseApiResponse<ServerStatus>(await fetch(url));
  }

  async apoptose(): Promise<string> {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/apoptose`, this.baseUrl);
    return parseApiResponse<string>(await fetch(url, { headers: this.getDeviceAuthHeaders() }));
  }

  async listDevices(options?: DeviceListOptions): Promise<DeviceDto[]> {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/device`, this.baseUrl);
    if (options?.thumbnails) url.searchParams.set('thumbnails', options.thumbnails);
    if (options?.width) url.searchParams.set('width', String(options.width));
    if (options?.prefix) url.searchParams.set('prefix', options.prefix);
    if (options?.maxAge) url.searchParams.set('maxAge', String(options.maxAge));
    const response = await fetch(url, { headers: this.getDeviceAuthHeaders() });
    return parseApiResponse<DeviceDto[]>(response);
  }

  // Authentication endpoints (/auth/*)
  async signup(email: string, password: string): Promise<UserProfile> {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/auth/signup`, this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return parseApiResponse<UserProfile>(res);
  }

  async signin(email: string, password: string): Promise<{ access_token: string }> {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/auth/signin`, this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await parseApiResponse<{ access_token: string }>(res);
    this.jwtToken = data.access_token;
    return data;
  }

  // User account & device token endpoints (/user/*)
  async getMe(): Promise<UserProfile> {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/user/me`, this.baseUrl);
    const res = await fetch(url, {
      method: 'GET',
      headers: this.getJwtAuthHeaders(),
    });
    return parseApiResponse<UserProfile>(res);
  }

  async issueDeviceToken(): Promise<{ token: string }> {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/user/token`, this.baseUrl);
    const res = await fetch(url, {
      method: 'PUT',
      headers: this.getJwtAuthHeaders(),
    });
    return parseApiResponse<{ token: string }>(res);
  }

  async allowDeviceAccess(email: string, serial: string): Promise<string[]> {
    const prefix = await this.getPrefix();
    const url = new URL(`${prefix}/user/allow`, this.baseUrl);
    const res = await fetch(url, {
      method: 'POST',
      headers: this.getJwtAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ email, serial }),
    });
    return parseApiResponse<string[]>(res);
  }

  connectDeviceTracker(onEvent: (ev: TrackerEvent) => void, onStatusChange?: (connected: boolean) => void): () => void {
    let closedByClient = false;
    let ws: WebSocket | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

    const connect = async (): Promise<void> => {
      if (closedByClient) return;
      try {
        const prefix = await this.getPrefix();
        const wsBase = this.baseUrl.replace(/^http/, 'ws');
        const wsUrl = `${wsBase}${prefix}/device`;
        ws = new WebSocket(wsUrl);
        ws.onopen = () => {
          if (this.deviceToken && ws) {
            ws.send(`auth ${this.deviceToken}`);
          }
          onStatusChange?.(true);
        };
        ws.onmessage = (msg) => {
          if (typeof msg.data !== 'string') return;
          const parts = msg.data.trim().split(/\s+/);
          if ((parts[0] === 'online' || parts[0] === 'offline') && parts[1]) {
            onEvent({
              status: parts[0],
              id: parts[1],
              type: parts[2] || parts[0],
            });
          }
        };
        ws.onclose = () => {
          onStatusChange?.(false);
          if (!closedByClient) {
            reconnectTimer = setTimeout(() => {
              void connect();
            }, 4000);
          }
        };
        ws.onerror = () => {
          onStatusChange?.(false);
        };
      } catch {
        onStatusChange?.(false);
        if (!closedByClient) {
          reconnectTimer = setTimeout(() => {
            void connect();
          }, 5000);
        }
      }
    };

    void connect();

    return () => {
      closedByClient = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
        ws.close();
      }
    };
  }
}
