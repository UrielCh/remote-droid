import { EventEmitter } from 'node:events';
import { Test, TestingModule } from '@nestjs/testing';
import { RequestMethod, ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { isYaWebAdbAvailable } from '@u4/adbkit';
import supertest from 'supertest';
import { EntityId } from 'redis-om';

import { AppModule } from './app.module.js';
import { AdbClientService } from './device/adbClient.service.js';
import { DroidUser, type DroidUserEntity } from './db/user.entity.js';
import { WsAdapterCatchAll } from './WsAdapterCatchAll.js';
import { globalPrefix } from './env.js';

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

describe('App bootstrap (NestJS 12 smoke test)', () => {
  let app: NestExpressApplication;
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
      ],
    });

    const options = new DocumentBuilder().setTitle('Remote-droid').setVersion('0.1.12').build();
    const document = SwaggerModule.createDocument(app, options);
    expect(document.paths).toBeDefined();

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

  it('GET /prefix returns configured prefix', async () => {
    const res = await supertest(app.getHttpServer()).get('/prefix').expect(200);
    expect(res.body).toEqual({ prefix: globalPrefix });
  });

  it('GET /device/ returns empty array when no devices are connected', async () => {
    const prefix = globalPrefix === '/' ? '' : globalPrefix;
    const res = await supertest(app.getHttpServer()).get(`${prefix}/device`).expect(200);
    expect(res.body).toEqual([]);
  });
});
