import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import fs from 'node:fs';
import { MiddlewareConsumer, Module, OnModuleInit } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import type { Express, Request, Response } from 'express';
import { UserModule } from './user/user.module.js';
import { AuthModule } from './auth/auth.module.js';
import { DeviceModule } from './device/device.module.js';
import { DBModule } from './db/db.module.js';
import { InfoModule } from './info/info.module.js';
import { PingController } from './PingController.js';
import { HealthModule } from './health/health.module.js';
import { getSwaggerPath, globalPrefix, globalPrefixs } from './env.js';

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

export function renderIndexHtml(rawHtml: string, prefixSegments: readonly string[] = globalPrefixs): string {
  const prefix = prefixSegments.length ? `/${prefixSegments.join('/')}` : '';
  const swaggerUrl = getSwaggerPath(prefixSegments);
  const metaTag = `<meta name="rdroid-prefix" content="${prefix}">`;
  let html = rawHtml;
  if (html.includes('<meta name="rdroid-prefix"')) {
    html = html.replace(/<meta name="rdroid-prefix" content="[^"]*">/, metaTag);
  } else {
    html = html.replace('</head>', `${metaTag}</head>`);
  }
  if (prefix) {
    html = html
      .replace('href="/styles.css"', `href="${prefix}/styles.css"`)
      .replace('src="/client.js"', `src="${prefix}/client.js"`)
      .replace('href="/api"', `href="${swaggerUrl}"`);
  }
  return html;
}

@Module({
  imports: [AuthModule, ConfigModule.forRoot({ isGlobal: true }), DeviceModule, DBModule, InfoModule, UserModule, HealthModule],
  controllers: [PingController],
  providers: [],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {
    // empty
  }

  onModuleInit(): void {
    const httpAdapter = this.httpAdapterHost?.httpAdapter;
    if (!httpAdapter) return;
    const rootPath = resolvePublicPath();
    const indexPath = join(rootPath, 'index.html');
    const expressApp = httpAdapter.getInstance?.() as Express | undefined;

    const sendIndex = (_req: Request, res: Response): void => {
      try {
        const rawHtml = fs.readFileSync(indexPath, 'utf8');
        res.type('text/html; charset=utf-8').send(renderIndexHtml(rawHtml));
      } catch {
        res.status(404).send('UI not built');
      }
    };

    if (expressApp && typeof expressApp.get === 'function') {
      expressApp.get('/', sendIndex);
      expressApp.get('/index.html', sendIndex);
      if (globalPrefixs.length) {
        expressApp.get(globalPrefix, sendIndex);
        expressApp.get(`${globalPrefix}/`, sendIndex);
        expressApp.get(`${globalPrefix}/index.html`, sendIndex);
      }
    }

    const adapter = httpAdapter as { useStaticAssets?: (path: string, options: Record<string, unknown>) => void };
    if (typeof adapter.useStaticAssets === 'function') {
      adapter.useStaticAssets(rootPath, { index: false, redirect: false });
      if (globalPrefixs.length) {
        adapter.useStaticAssets(rootPath, { prefix: globalPrefix, index: false, redirect: false });
      }
    }
  }

  configure(_consumer: MiddlewareConsumer): void {
    // empty
  }
}
