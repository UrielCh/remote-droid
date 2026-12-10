import { EventEmitter } from 'node:events';
import { Test, TestingModule } from '@nestjs/testing';
import { RequestMethod, ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { isYaWebAdbAvailable } from '@u4/adbkit';
import supertest from 'supertest';
import { EntityId } from 'redis-om';

import { AppModule, renderIndexHtml } from './app.module.js';
import { AdbClientService } from './device/adbClient.service.js';
import { DeviceService } from './device/device.service.js';
import PhoneGUI from './device/PhoneGUI.js';
import { DroidUser, type DroidUserEntity } from './db/user.entity.js';
import { WsAdapterCatchAll } from './WsAdapterCatchAll.js';
import { getSwaggerPath, globalPrefix, globalPrefixs, swaggerPath } from './env.js';
import { buildLlmsTxt } from './llms.js';

describe('DroidUser entity', () => {
  it('hydrates from redis-om entity and checks permissions', () => {
    const now = Date.now();
    const raw: DroidUserEntity = {
      [EntityId]: 'user-123',
      createdAt: new Date(now),
      updatedAt: new Date(now),
      email: 'alice@example.com',
      hash: 'secret-hash',
      name: 'Alice',
      role: 'user',
      devices: ['DEV001'],
      tokens: ['tok1'],
    };

    const user = DroidUser.fromEntity(raw);
    expect(user.entityId).toBe('user-123');
    expect(user.createdAt).toBe(now);
    expect(user.allowDevice('DEV001')).toBe(true);
    expect(user.allowDevice('DEV002')).toBe(false);

    const admin = new DroidUser({ ...user.toJSON(), entityId: 'admin-1', role: 'admin' });
    expect(admin.allowDevice('ANY_SERIAL')).toBe(true);
  });
});

describe('AdbClientService (ya-webadb pure JS ADB server)', () => {
  it('has ya-webadb optional dependencies available', async () => {
    await expect(isYaWebAdbAvailable()).resolves.toBe(true);
  });

  it('defaults to ya-webadb backend', async () => {
    const svc = new AdbClientService();
    expect(svc.backend).toBe('ya-webadb');
    expect(svc.options.backend).toBe('ya-webadb');
    await expect(svc.onModuleInit()).resolves.toBeUndefined();
  });

  it('respects ADB_* config overrides', () => {
    const config = new ConfigService({
      ADB_BACKEND: 'native',
      ADB_HOST: '192.168.1.50',
      ADB_PORT: '5038',
      ADB_STOP_NATIVE_ON_USB_BUSY: 'true',
    });
    const svc = new AdbClientService(config);
    expect(svc.backend).toBe('native');
    expect(svc.options).toEqual({
      backend: 'native',
      host: '192.168.1.50',
      port: 5038,
      stopNativeAdbServerOnUsbBusy: true,
    });
  });
});

describe('Prefix routing helpers', () => {
  it('computes Swagger path under /api with or without prefix', () => {
    expect(getSwaggerPath([])).toBe('/api');
    expect(getSwaggerPath(['remote', 'p1'])).toBe('/remote/p1/api');
  });

  it('rewrites UI HTML assets, meta prefix, and Swagger link when prefixed', () => {
    const sample =
      '<!DOCTYPE html><html><head><link rel="stylesheet" href="/styles.css"></head><body><a href="/api">Swagger API</a><script type="module" src="/client.js"></script></body></html>';

    const rootHtml = renderIndexHtml(sample, []);
    expect(rootHtml).toContain('<meta name="rdroid-prefix" content="">');
    expect(rootHtml).toContain('href="/styles.css"');
    expect(rootHtml).toContain('src="/client.js"');
    expect(rootHtml).toContain('href="/api"');

    const prefixedHtml = renderIndexHtml(sample, ['remote', 'p1']);
    expect(prefixedHtml).toContain('<meta name="rdroid-prefix" content="/remote/p1">');
    expect(prefixedHtml).toContain('href="/remote/p1/styles.css"');
    expect(prefixedHtml).toContain('src="/remote/p1/client.js"');
    expect(prefixedHtml).toContain('href="/remote/p1/api"');
  });

  it('generates llms.txt pointing UI to prefix root and Swagger to prefix/api', () => {
    const prefixedDoc = buildLlmsTxt('http://100.70.43.3', ['remote', 'p1']);
    expect(prefixedDoc).toContain('[Web UI](http://100.70.43.3/remote/p1/)');
    expect(prefixedDoc).toContain('[Swagger UI](http://100.70.43.3/remote/p1/api)');
    expect(prefixedDoc).toContain('[OpenAPI JSON Schema](http://100.70.43.3/remote/p1/api-json)');
    expect(prefixedDoc).toContain('[Health Check](http://100.70.43.3/remote/p1/health)');
    expect(prefixedDoc).toContain('[Prefix Info](http://100.70.43.3/remote/p1/prefix)');

    const rootDoc = buildLlmsTxt('http://localhost:3009', []);
    expect(rootDoc).toContain('[Web UI](http://localhost:3009/)');
    expect(rootDoc).toContain('[Swagger UI](http://localhost:3009/api)');
    expect(rootDoc).toContain('[OpenAPI JSON Schema](http://localhost:3009/api-json)');
  });
});

describe('App bootstrap (NestJS 12 smoke test)', () => {
  let app: NestExpressApplication;
  let swaggerPaths: string[] = [];
  const originalJwtSecret = process.env.JWT_SECRET;
  const originalRedisUrl = process.env.DATABASE_REDIS_URL;

  beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret';
    delete process.env.DATABASE_REDIS_URL;

    const fakeTracker = new EventEmitter();
    const fakeAdbClientService = {
      tracker: Promise.resolve(fakeTracker),
      listDevices: () => Promise.resolve([]),
      onModuleDestroy: () => Promise.resolve(),
    };

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(AdbClientService)
      .useValue(fakeAdbClientService)
      .compile();

    app = moduleFixture.createNestApplication<NestExpressApplication>({ logger: false });
    app.useGlobalPipes(new ValidationPipe({ transform: true }));
    app.useWebSocketAdapter(new WsAdapterCatchAll(app));
    app.setGlobalPrefix(globalPrefix, {
      exclude: [
        { path: 'health', method: RequestMethod.GET },
        { path: 'prefix', method: RequestMethod.GET },
        { path: 'llms.txt', method: RequestMethod.GET },
      ],
    });

    const options = new DocumentBuilder().setTitle('Remote-droid').setVersion('0.1.12').build();
    const document = SwaggerModule.createDocument(app, options);
    expect(document.paths).toBeDefined();
    swaggerPaths = Object.keys(document.paths);
    SwaggerModule.setup(swaggerPath, app, document);

    await app.init();
  });

  afterAll(async () => {
    if (app) await app.close();
    if (originalJwtSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = originalJwtSecret;
    if (originalRedisUrl !== undefined) process.env.DATABASE_REDIS_URL = originalRedisUrl;
  });

  it('GET /health returns 200', async () => {
    const res = await supertest(app.getHttpServer()).get('/health').expect(200);
    expect(res.body.status).toBe('ok');
  });

  it('GET /llms.txt returns markdown documentation for LLMs', async () => {
    const res = await supertest(app.getHttpServer()).get('/llms.txt').expect(200);
    expect(res.headers['content-type']).toMatch(/text\/markdown/);
    expect(res.text).toContain('# Remote-droid');
    expect(res.text).toContain('OpenAPI JSON Schema');
    expect(res.text).toContain('/device');
  });

  it('GET /prefix returns configured prefix', async () => {
    const res = await supertest(app.getHttpServer()).get('/prefix').expect(200);
    expect(res.body).toEqual({ prefix: globalPrefix });
  });

  it('GET /info/status returns server and auth metadata', async () => {
    const prefix = globalPrefix === '/' ? '' : globalPrefix;
    const res = await supertest(app.getHttpServer()).get(`${prefix}/info/status`).expect(200);
    expect(res.body.prefix).toBe(globalPrefix);
    expect(typeof res.body.nodename).toBe('string');
    expect(res.body.swaggerUrl).toBe(swaggerPath);
    expect(res.body.authRequired).toBe(false);
  });

  it('serves GUI at /, /index.html, /styles.css, /client.js, and at globalPrefix when configured', async () => {
    const prefix = globalPrefix === '/' ? '' : globalPrefix;
    const rootRes = await supertest(app.getHttpServer()).get('/').expect(200);
    expect(rootRes.text).toContain('Remote Droid');
    expect(rootRes.text).toContain(`<meta name="rdroid-prefix" content="${prefix}">`);
    expect(rootRes.text).toContain(`href="${swaggerPath}"`);

    const htmlRes = await supertest(app.getHttpServer()).get('/index.html').expect(200);
    expect(htmlRes.text).toContain('Remote Droid');
    expect(htmlRes.text).toContain(`${prefix}/styles.css`);
    expect(htmlRes.text).toContain(`${prefix}/client.js`);

    await supertest(app.getHttpServer()).get('/styles.css').expect(200);
    await supertest(app.getHttpServer()).get('/client.js').expect(200);

    if (globalPrefixs.length) {
      const prefixedRes = await supertest(app.getHttpServer()).get(globalPrefix).expect(200);
      expect(prefixedRes.text).toContain('Remote Droid');
      expect(prefixedRes.text).toContain(`href="${prefix}/styles.css"`);
      expect(prefixedRes.text).toContain(`src="${prefix}/client.js"`);
      expect(prefixedRes.text).toContain(`href="${swaggerPath}"`);

      await supertest(app.getHttpServer()).get(`${globalPrefix}/`).expect(200);
      await supertest(app.getHttpServer()).get(`${globalPrefix}/index.html`).expect(200);
      await supertest(app.getHttpServer()).get(`${globalPrefix}/styles.css`).expect(200);
      await supertest(app.getHttpServer()).get(`${globalPrefix}/client.js`).expect(200);

      const prefixedLlms = await supertest(app.getHttpServer()).get(`${globalPrefix}/llms.txt`).expect(200);
      expect(prefixedLlms.headers['content-type']).toMatch(/text\/markdown/);
      expect(prefixedLlms.text).toContain(swaggerPath);

      const prefixedPrefix = await supertest(app.getHttpServer()).get(`${globalPrefix}/prefix`).expect(200);
      expect(prefixedPrefix.body).toEqual({ prefix: globalPrefix });

      const prefixedHealth = await supertest(app.getHttpServer()).get(`${globalPrefix}/health`).expect(200);
      expect(prefixedHealth.body.status).toBe('ok');
    }
  });

  it('serves Swagger UI and OpenAPI JSON at swaggerPath', async () => {
    const uiNoSlashRes = await supertest(app.getHttpServer()).get(swaggerPath).expect(200);
    expect(uiNoSlashRes.text).toContain('Swagger UI');

    const uiRes = await supertest(app.getHttpServer()).get(`${swaggerPath}/`).expect(200);
    expect(uiRes.text).toContain('Swagger UI');

    const jsonRes = await supertest(app.getHttpServer()).get(`${swaggerPath}-json`).expect(200);
    expect(jsonRes.body.openapi).toBeDefined();
    expect(jsonRes.body.info.title).toBe('Remote-droid');
  });

  it('exposes new GUI helper endpoints in Swagger document', () => {
    const prefix = globalPrefix === '/' ? '' : globalPrefix;
    expect(swaggerPaths).toContain(`${prefix}/info/status`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/install-apk`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/launch/{package}`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/force-stop/{package}`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/package/{package}`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/settings/{namespace}`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/settings/{namespace}/{key}`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/files`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/clipboard`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/rotate`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/notifications`);
    expect(swaggerPaths).toContain(`${prefix}/device/{serial}/screen-power`);
  });

  it('GET /device/ returns empty array when no devices are connected', async () => {
    const prefix = globalPrefix === '/' ? '' : globalPrefix;
    const res = await supertest(app.getHttpServer()).get(`${prefix}/device`).expect(200);
    expect(res.body).toEqual([]);
  });

  it('handles percentage tap, settings, and file listing on mocked device', async () => {
    const prefix = globalPrefix === '/' ? '' : globalPrefix;
    const deviceService = app.get(DeviceService);
    const tappedCoords: Array<[number, number]> = [];
    const execCmds: string[] = [];

    const mockPhoneGui = {
      serial: 'MOCK01',
      device: { id: 'MOCK01', type: 'device' },
      getSize: () => Promise.resolve({ width: 1920, height: 1080 }),
      tap: (x: number, y: number) => {
        tappedCoords.push([x, y]);
        return Promise.resolve();
      },
      swipe: () => Promise.resolve(),
      close: () => Promise.resolve(),
      client: {
        execOut: (cmd: string) => {
          execCmds.push(cmd);
          if (cmd.startsWith('settings list global')) {
            return Promise.resolve('adb_enabled=1\nanimator_duration_scale=0.5\n');
          }
          if (cmd.startsWith('monkey ')) {
            return Promise.resolve('Events injected: 1');
          }
          return Promise.resolve('');
        },
        readdir: () =>
          Promise.resolve([
            {
              name: 'Download',
              size: 4096,
              mtime: new Date('2026-01-01T00:00:00Z'),
              mode: 16877,
              isDirectory: () => true,
              isSymbolicLink: () => false,
            },
          ]),
      },
    } as unknown as PhoneGUI;

    deviceService.phonesCache.set('MOCK01', Promise.resolve(mockPhoneGui));
    try {
      await supertest(app.getHttpServer()).post(`${prefix}/device/MOCK01/tap`).send({ px: 75, py: 50, durartion: 0 }).expect(201);
      expect(tappedCoords).toEqual([[1440, 540]]);

      const settingsRes = await supertest(app.getHttpServer()).get(`${prefix}/device/MOCK01/settings/global`).expect(200);
      expect(settingsRes.body).toEqual({ adb_enabled: '1', animator_duration_scale: '0.5' });

      await supertest(app.getHttpServer()).put(`${prefix}/device/MOCK01/settings/global/animator_duration_scale`).send({ value: '0' }).expect(200);

      const filesRes = await supertest(app.getHttpServer()).get(`${prefix}/device/MOCK01/files?path=/sdcard`).expect(200);
      expect(filesRes.body).toHaveLength(1);
      expect(filesRes.body[0].name).toBe('Download');
      expect(filesRes.body[0].isDirectory).toBe(true);

      const launchRes = await supertest(app.getHttpServer()).post(`${prefix}/device/MOCK01/launch/com.android.chrome`).expect(201);
      expect(launchRes.body.launched).toBe(true);
    } finally {
      deviceService.phonesCache.delete('MOCK01');
    }
  });

  it('routes touch, clipboard, rotation, and display controls through Scrcpy on PhoneGUI', async () => {
    const prefix = globalPrefix === '/' ? '' : globalPrefix;
    const deviceService = app.get(DeviceService);
    const scrcpyCalls: string[] = [];
    let clipboardVal = 'initial-clip';

    const fakeScrcpy = Object.assign(new EventEmitter(), {
      width: Promise.resolve(540),
      height: Promise.resolve(1200),
      firstFrame: Promise.resolve(),
      start: () => Promise.resolve(),
      stop: () => true,
      injectTouchEvent: (action: number, _pid: bigint, pos: { x: number; y: number }, screen: { x: number; y: number }, pressure: number) => {
        scrcpyCalls.push(`touch:${action}:${pos.x},${pos.y}/${screen.x}x${screen.y}:p=${pressure}`);
        return Promise.resolve(true);
      },
      injectKeycodeEvent: (action: number, keyCode: number) => {
        scrcpyCalls.push(`key:${action}:${keyCode}`);
        return Promise.resolve();
      },
      injectText: (text: string) => {
        scrcpyCalls.push(`text:${text}`);
        return Promise.resolve();
      },
      setClipboard: (text: string) => {
        clipboardVal = text;
        scrcpyCalls.push(`setClipboard:${text}`);
        return Promise.resolve();
      },
      getClipboard: () => Promise.resolve(clipboardVal),
      rotateDevice: () => {
        scrcpyCalls.push('rotate');
        return Promise.resolve();
      },
      expandNotificationPanel: () => {
        scrcpyCalls.push('expandNotifications');
        return Promise.resolve();
      },
      collapsePanels: () => {
        scrcpyCalls.push('collapsePanels');
        return Promise.resolve();
      },
      setScreenPowerMode: (on: boolean) => {
        scrcpyCalls.push(`screenPower:${on}`);
        return Promise.resolve();
      },
    });

    const realPhoneGui = new PhoneGUI({
      id: 'SCRCPY01',
      type: 'device',
      getClient: () => ({
        serial: 'SCRCPY01',
        scrcpy: () => fakeScrcpy,
        getProperties: () => Promise.resolve({ 'ro.product.model': 'Pixel' }),
      }),
    } as never);

    deviceService.phonesCache.set('SCRCPY01', Promise.resolve(realPhoneGui));
    try {
      await realPhoneGui.touchDown(0.5, 0.25, true);
      await realPhoneGui.touchUp(0.5, 0.25, true);
      expect(scrcpyCalls).toContain('touch:0:270,300/540x1200:p=65535');
      expect(scrcpyCalls).toContain('touch:1:270,300/540x1200:p=0');

      await supertest(app.getHttpServer()).post(`${prefix}/device/SCRCPY01/past`).send({ text: 'hello-scrcpy' }).expect(201);
      const clipRes = await supertest(app.getHttpServer()).get(`${prefix}/device/SCRCPY01/clipboard`).expect(200);
      expect(clipRes.body).toEqual({ text: 'hello-scrcpy' });

      await supertest(app.getHttpServer()).post(`${prefix}/device/SCRCPY01/rotate`).expect(201);
      await supertest(app.getHttpServer()).post(`${prefix}/device/SCRCPY01/notifications`).send({ open: true }).expect(201);
      await supertest(app.getHttpServer()).post(`${prefix}/device/SCRCPY01/screen-power`).send({ on: false }).expect(201);

      expect(scrcpyCalls).toContain('setClipboard:hello-scrcpy');
      expect(scrcpyCalls).toContain('rotate');
      expect(scrcpyCalls).toContain('expandNotifications');
      expect(scrcpyCalls).toContain('screenPower:false');
    } finally {
      await realPhoneGui.close('test done');
      deviceService.phonesCache.delete('SCRCPY01');
    }
  });
});
