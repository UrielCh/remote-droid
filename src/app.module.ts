import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import fs from 'node:fs';
import { DynamicModule, MiddlewareConsumer, Module, OnModuleInit } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './user/user.module.js';
import { AuthModule } from './auth/auth.module.js';
import { DeviceModule } from './device/device.module.js';
import { DBModule } from './db/db.module.js';
import { InfoModule } from './info/info.module.js';
import { PingController } from './PingController.js';
import { HealthModule } from './health/health.module.js';
import { ServeStaticModule } from '@nestjs/serve-static';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export function resolvePublicPath(): string {
  const candidates = [join(__dirname, '..', 'public'), join(__dirname, '..', '..', 'public'), join(__dirname, '..', '..', '..', 'public')];
  for (const candidate of candidates) {
    if (fs.existsSync(join(candidate, 'index.html'))) {
      return candidate;
    }
  }
  return candidates[0];
}

function getStaticModule(): DynamicModule {
  const rootPath = resolvePublicPath();
  return ServeStaticModule.forRoot({ rootPath, renderPath: '/' });
}

@Module({
  imports: [AuthModule, ConfigModule.forRoot({ isGlobal: true }), DeviceModule, DBModule, InfoModule, UserModule, HealthModule, getStaticModule()],
  controllers: [PingController],
  providers: [],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {
    // empty
  }

  onModuleInit(): void {
    const adapter = this.httpAdapterHost?.httpAdapter as { useStaticAssets?: (path: string, options: Record<string, unknown>) => void } | undefined;
    if (adapter && typeof adapter.useStaticAssets === 'function') {
      adapter.useStaticAssets(resolvePublicPath(), {});
    }
  }

  configure(_consumer: MiddlewareConsumer): void {
    // empty
  }
}
