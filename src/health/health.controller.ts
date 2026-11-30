import { Controller, Get, Header, Req } from '@nestjs/common';
import { ApiOperation, ApiProduces, ApiTags } from '@nestjs/swagger';
import { HealthCheckService, HealthCheck, DiskHealthIndicator, MemoryHealthIndicator, HealthIndicatorFunction } from '@nestjs/terminus';
import type { Request } from 'express';
import { globalPrefix } from '../env.js';
import { buildLlmsTxt } from '../llms.js';
// const isWin = process.platform === 'win32';

@ApiTags('Info')
@Controller('') // health
export class HealthController {
  // private http: HttpHealthIndicator
  constructor(
    private health: HealthCheckService,
    private readonly disk: DiskHealthIndicator,
    private memory: MemoryHealthIndicator,
  ) {
    // empty
  }

  @ApiOperation({
    summary: 'health check.',
    description: 'health check.',
  })
  @Get('/health')
  @HealthCheck()
  check() {
    const checks: HealthIndicatorFunction[] = [];
    // checks.push(() => this.memory.checkRSS('memory_rss', 50 * 1024 * 1024));
    // checks.push(() => this.memory.checkHeap('memory_heap', 50 * 1024 * 1024)];
    // if (!isWin) checks.push(() => this.disk.checkStorage('storage', { path: '/', threshold: 50 * 1024 * 1024 * 1024 }));
    // () => this.http.pingCheck('nestjs-docs', 'https://docs.nestjs.com')
    return this.health.check(checks);
  }

  @ApiOperation({
    summary: 'Get the node prefix info.',
    description: 'Get the node prefix info.',
  })
  @Get('prefix')
  getPrefix(): { prefix: string } {
    return { prefix: globalPrefix };
  }

  @ApiOperation({
    summary: 'LLM-friendly service documentation (llms.txt).',
    description: 'Returns a concise Markdown guide explaining how to discover, authenticate with, and use Remote-droid.',
  })
  @ApiProduces('text/markdown')
  @Header('Content-Type', 'text/markdown; charset=utf-8')
  @Get('/llms.txt')
  getLlmsTxt(@Req() req: Request): string {
    const host = req.get('host');
    const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
    const origin = host ? `${proto}://${host}` : '';
    return buildLlmsTxt(origin);
  }
}
