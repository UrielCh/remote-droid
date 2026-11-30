import { type Entity, EntityId, Schema } from 'redis-om';

export interface DroidUserModel {
  entityId?: string;
  createdAt: number;
  updatedAt: number;
  email: string;
  hash: string;
  name: string;
  role: string;
  devices: string[];
  tokens: string[];
}

export type DroidUserEntity = Entity & {
  createdAt: Date | number;
  updatedAt: Date | number;
  email: string;
  hash: string;
  name: string;
  role: string;
  devices: string[];
  tokens: string[];
};

export class DroidUser implements DroidUserModel {
  entityId: string;
  createdAt: number;
  updatedAt: number;
  email: string;
  hash: string;
  name: string;
  role: string;
  devices: string[];
  tokens: string[];

  constructor(data: DroidUserModel & { entityId: string }) {
    this.entityId = data.entityId;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
    this.email = data.email;
    this.hash = data.hash;
    this.name = data.name;
    this.role = data.role;
    this.devices = data.devices;
    this.tokens = data.tokens;
  }

  static fromEntity(entity: DroidUserEntity): DroidUser {
    const createdAt = entity.createdAt instanceof Date ? entity.createdAt.getTime() : Number(entity.createdAt ?? 0);
    const updatedAt = entity.updatedAt instanceof Date ? entity.updatedAt.getTime() : Number(entity.updatedAt ?? 0);
    return new DroidUser({
      entityId: entity[EntityId] ?? '',
      createdAt,
      updatedAt,
      email: entity.email ?? '',
      hash: entity.hash ?? '',
      name: entity.name ?? '',
      role: entity.role ?? '',
      devices: Array.isArray(entity.devices) ? [...entity.devices] : [],
      tokens: Array.isArray(entity.tokens) ? [...entity.tokens] : [],
    });
  }

  toEntity(): DroidUserEntity {
    return {
      createdAt: new Date(this.createdAt),
      updatedAt: new Date(this.updatedAt),
      email: this.email,
      hash: this.hash,
      name: this.name,
      role: this.role,
      devices: this.devices,
      tokens: this.tokens,
    };
  }

  toJSON(): DroidUserModel {
    return {
      entityId: this.entityId,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      email: this.email,
      hash: this.hash,
      name: this.name,
      role: this.role,
      devices: this.devices,
      tokens: this.tokens,
    };
  }

  allowDevice(serial: string): boolean {
    if (this.role === 'admin') return true;
    if (this.devices.includes(serial)) return true;
    return false;
  }
}

export type DroidUserFull = DroidUser;

export const droidUserSchema = new Schema<DroidUserEntity>('DroidUser', {
  createdAt: { type: 'date', indexed: false },
  updatedAt: { type: 'date', indexed: false },
  email: { type: 'string', normalized: true },
  hash: { type: 'string', indexed: false },
  name: { type: 'string', indexed: false },
  role: { type: 'string' },
  devices: { type: 'string[]' },
  tokens: { type: 'string[]' },
});
