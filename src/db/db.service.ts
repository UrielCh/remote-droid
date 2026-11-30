import { randomBytes } from 'node:crypto';

import { createClient } from 'redis';
import { Repository } from 'redis-om';
import { ConfigService } from '@nestjs/config';
import { ConflictException, NotFoundException, OnModuleDestroy, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common';

import { DroidUser, type DroidUserEntity, type DroidUserFull, type DroidUserModel, droidUserSchema } from './user.entity.js';
import { AllowParamsDto } from '../user/dto/allowParams.dto.js';

declare type RedisConnection = ReturnType<typeof createClient>;

const EMAIL_SET = 'rdroid:email';
const MAX_TOKEN = 3;

export class DbService implements OnModuleDestroy {
  redis: RedisConnection | undefined;
  #user!: Repository<DroidUserEntity>;
  #adminToken!: string;

  constructor(private config: ConfigService) {
    // empty
  }

  async init(): Promise<DbService> {
    this.#adminToken = this.config.get('ADMIN_TOKEN') || '';
    // if (this.#adminToken) return this;
    const provider = this.config.get('DATABASE_PROVIDER');
    if (!provider || provider === 'redis') {
      const url = this.config.get('DATABASE_REDIS_URL') as string;
      if (!url && provider) {
        throw new Error('DATABASE_REDIS_URL env variable must be provided to connect Redis');
      }
      if (url) {
        try {
          this.redis = createClient({ url });
          await this.redis.connect();
          this.#user = new Repository<DroidUserEntity>(droidUserSchema, this.redis);
          await this.#user.createIndex();
        } catch (e) {
          console.error(`Failed to connectd Redis: ${url} err:${(e as Error).message}`);
          if (!this.#adminToken) throw e;
          console.error('New User creation will not be available. (an adminToken is defined)');
        }
      }
    }
    return this;
  }
  get adminToken(): string {
    return this.#adminToken;
  }

  countUser = Promise.resolve(0);
  lastcount = 0;
  async addDroidUser(user: DroidUserModel): Promise<DroidUserFull> {
    if (!this.redis) throw new ServiceUnavailableException('No Database enabled');
    const isFree = await this.redis.SADD(EMAIL_SET, user.email);
    if (!isFree) throw new ConflictException('Account Exists');
    const haveusers = await this.haveUser();
    if (!haveusers && !this.adminToken) {
      user.role = 'admin';
    } else {
      user.role = 'user';
    }
    const entity: DroidUserEntity = {
      createdAt: new Date(user.createdAt),
      updatedAt: new Date(user.updatedAt),
      email: user.email,
      hash: user.hash,
      name: user.name,
      role: user.role,
      devices: user.devices,
      tokens: user.tokens,
    };
    const dbuser = await this.#user.save(entity);
    this.countUser = Promise.resolve(1);
    return DroidUser.fromEntity(dbuser);
  }

  async onModuleDestroy(): Promise<void> {
    if (this.redis?.isOpen) {
      await this.redis.quit();
    }
  }

  async haveUser(): Promise<boolean> {
    if (!this.redis) return false;
    const old = await this.countUser;
    if (old > 0) return true;
    const now = Date.now();
    if (this.lastcount + 10000 < now) {
      this.lastcount = now;
      this.countUser = this.#user.search().count();
    }
    const newCnt = await this.countUser;
    return newCnt > 0;
  }

  async getDroidUser(userId: string): Promise<DroidUserFull | null> {
    if (!this.redis) return null;
    const user = await this.#user.fetch(userId);
    if (!user || !user.email) return null;
    return DroidUser.fromEntity(user);
  }

  async getDroidUserAll(): Promise<DroidUserFull[]> {
    if (!this.redis) return [];
    const users = await this.#user.search().return.all();
    return users.map((u) => DroidUser.fromEntity(u));
  }

  async getDroidUserByEmail(email: string): Promise<DroidUserFull | null> {
    if (!this.redis) return null;
    const user = await this.#user.search().where('email').equal(email).return.first();
    if (!user) return null;
    return DroidUser.fromEntity(user);
  }

  async cleanDb(): Promise<void> {
    if (!this.redis) return;
    const ids = await this.#user.search().allIds();
    if (ids.length > 0) {
      await this.#user.remove(ids);
    }
    await this.redis.del(EMAIL_SET);
    this.countUser = Promise.resolve(0);
    this.lastcount = 0;
  }

  async getDroidUserByToken(token: string): Promise<DroidUserFull | null> {
    if (!this.redis) return null;
    if (!token) return null;
    const user = await this.#user.search().where('tokens').contains(token).return.first();
    if (!user) return null;
    return DroidUser.fromEntity(user);
  }

  async addToken(user: DroidUserFull): Promise<string> {
    if (!this.redis) throw new ServiceUnavailableException('No Database enabled');
    if (user.tokens && user.tokens.length >= MAX_TOKEN) {
      throw new UnauthorizedException('MAX_TOKEN exceded');
    }
    const buf = await new Promise<Buffer>((r) => randomBytes(48, (ex, buf) => r(buf)));
    const token = buf.toString('base64').replace(/\//g, '_').replace(/\+/g, '-');
    user.tokens.push(token);
    user.updatedAt = Date.now();
    await this.#user.save(user.entityId, user.toEntity());
    return token;
  }

  async allowAccess(params: AllowParamsDto): Promise<string[]> {
    if (!this.redis) throw new ServiceUnavailableException('No Database enabled');
    const user = await this.getDroidUserByEmail(params.email);
    if (!user) throw new NotFoundException('user not found in base');
    if (user.devices.includes(params.serial)) throw new ConflictException('device allready authorized');
    user.devices.push(params.serial);
    user.updatedAt = Date.now();
    await this.#user.save(user.entityId, user.toEntity());
    return user.devices;
  }
}
