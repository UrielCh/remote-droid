import { Injectable, Logger, OnModuleDestroy, OnModuleInit, Optional } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { type AdbOptions, Client, type ClientOptions, createClient, isYaWebAdbAvailable, Tracker } from '@u4/adbkit';

export type AdbBackend = NonNullable<ClientOptions['backend']>;

function parseAdbBackend(value: string | undefined): AdbBackend {
  if (value === 'native' || value === 'auto' || value === 'ya-webadb') {
    return value;
  }
  return 'ya-webadb';
}

function parseBoolEnv(value: string | undefined): boolean {
  return value === 'true' || value === '1';
}

/**
 * Injectable Adb Client for Easy Mocking
 */
@Injectable()
export class AdbClientService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(AdbClientService.name);
  readonly backend: AdbBackend;
  readonly options: AdbOptions;
  client: Client;

  #tracker?: Promise<Tracker>;
  get tracker(): Promise<Tracker> {
    if (!this.#tracker) this.#tracker = this.client.trackDevices();
    return this.#tracker;
  }

  constructor(@Optional() config?: ConfigService) {
    const backend = parseAdbBackend(config?.get<string>('ADB_BACKEND'));
    const host = config?.get<string>('ADB_HOST');
    const portRaw = config?.get<string>('ADB_PORT');
    const port = portRaw ? Number(portRaw) : undefined;
    const stopNativeAdbServerOnUsbBusy = parseBoolEnv(config?.get<string>('ADB_STOP_NATIVE_ON_USB_BUSY'));

    this.backend = backend;
    this.options = {
      backend,
      ...(host ? { host } : {}),
      ...(port && Number.isFinite(port) ? { port } : {}),
      ...(stopNativeAdbServerOnUsbBusy ? { stopNativeAdbServerOnUsbBusy } : {}),
    };
    this.client = createClient(this.options);
  }

  async onModuleInit(): Promise<void> {
    const yaWebAdbAvailable = await isYaWebAdbAvailable();
    if (this.backend === 'ya-webadb' && !yaWebAdbAvailable) {
      throw new Error('Pure JS ADB server (ya-webadb) dependencies are not available');
    }
    this.logger.log(`ADB backend: ${this.backend} (ya-webadb available: ${yaWebAdbAvailable})`);
  }

  async onModuleDestroy(): Promise<void> {
    if (this.#tracker) {
      const tracker = await this.#tracker;
      tracker.end();
      this.#tracker = undefined;
    }
    this.client.once('error', () => null);
    try {
      await this.client.kill();
    } catch {
      // ignore cleanup errors if backend was never initialized
    }
  }

  listDevices(): ReturnType<Client['listDevices']> {
    return this.client.listDevices();
  }
}
