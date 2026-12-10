import { Module, OnModuleInit } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { HealthCheckService, TerminusModule } from '@nestjs/terminus';
import type { Express, Request, Response } from 'express';
import { globalPrefix, globalPrefixs } from '../env.js';
import { buildLlmsTxt } from '../llms.js';
import { HealthController } from './health.controller.js';

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
  providers: [],
})
export class HealthModule implements OnModuleInit {
  constructor(
    private readonly httpAdapterHost: HttpAdapterHost,
    private readonly health: HealthCheckService,
  ) {
    // empty
  }

  onModuleInit(): void {
    if (!globalPrefixs.length) return;
    const expressApp = this.httpAdapterHost?.httpAdapter?.getInstance?.() as Express | undefined;
    if (!expressApp || typeof expressApp.get !== 'function') return;

    expressApp.get(`${globalPrefix}/llms.txt`, (req: Request, res: Response) => {
      const host = req.get('host');
      const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
      const origin = host ? `${proto}://${host}` : '';
      res.type('text/markdown; charset=utf-8').send(buildLlmsTxt(origin));
    });

    expressApp.get(`${globalPrefix}/prefix`, (_req: Request, res: Response) => {
      res.json({ prefix: globalPrefix });
    });

    expressApp.get(`${globalPrefix}/health`, async (_req: Request, res: Response) => {
      try {
        const result = await this.health.check([]);
        res.json(result);
      } catch (err) {
        res.status(503).json(err instanceof Error ? { status: 'error', message: err.message } : err);
      }
    });
  }
}
