import * as fs from 'node:fs';
import * as os from 'node:os';
import { Controller, Get, Optional } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiProperty, ApiTags } from '@nestjs/swagger';
import { DbService } from '../db/db.service.js';
import { globalPrefix, globalPrefixs } from '../env.js';

export class ServerStatusDto {
  @ApiProperty({ example: 'macbook-pro.local' })
  nodename!: string;

  @ApiProperty({ example: '0.1.12' })
  version!: string;

  @ApiProperty({ example: '/remote/local' })
  prefix!: string;

  @ApiProperty({ example: '/remote/local' })
  swaggerUrl!: string;

  @ApiProperty({ description: 'Whether device endpoints require a Bearer token' })
  authRequired!: boolean;

  @ApiProperty({ description: 'Whether Redis user database is connected' })
  dbEnabled!: boolean;

  @ApiProperty({ description: 'Whether ADMIN_TOKEN is configured' })
  adminTokenConfigured!: boolean;

  @ApiProperty({ description: 'Whether at least one user account exists in DB' })
  hasUsers!: boolean;
}

function readPackageVersion(): string {
  if (process.env.VERSION) return process.env.VERSION;
  try {
    const pkg = JSON.parse(fs.readFileSync('package.json', { encoding: 'utf8' })) as { version?: string };
    return pkg.version || '0.0.0';
  } catch {
    return '0.0.0';
  }
}

@ApiTags('Info')
@Controller('info')
export class InfoController {
  private readonly version = readPackageVersion();

  constructor(@Optional() private readonly dbService?: DbService) {
    // empty
  }

  @ApiOperation({
    summary: 'Get the node name.',
    description: 'Get the node name or the hostname.',
  })
  @Get('nodename')
  getNodename(): { nodename: string } {
    return { nodename: os.hostname() };
  }

  @ApiOperation({
    summary: 'Get server, routing, and authentication status.',
    description: 'Returns node info, configured API/Swagger prefix, and active authentication mode for GUI discovery.',
  })
  @ApiOkResponse({ type: ServerStatusDto })
  @Get('status')
  async getStatus(): Promise<ServerStatusDto> {
    const adminTokenConfigured = Boolean(this.dbService?.adminToken);
    const dbEnabled = Boolean(this.dbService?.redis);
    const hasUsers = this.dbService ? await this.dbService.haveUser() : false;
    const authRequired = adminTokenConfigured || hasUsers;
    const swaggerUrl = globalPrefixs.length ? '/' + [...globalPrefixs].join('/') : '/api';
    return {
      nodename: os.hostname(),
      version: this.version,
      prefix: globalPrefix,
      swaggerUrl,
      authRequired,
      dbEnabled,
      adminTokenConfigured,
      hasUsers,
    };
  }
}
