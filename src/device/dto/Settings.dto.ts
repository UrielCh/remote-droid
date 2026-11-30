import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsString, Matches } from 'class-validator';
import { QPSerialDto } from './QPSerial.dto.js';

export const SETTINGS_NAMESPACES = ['system', 'secure', 'global'] as const;
export type SettingsNamespace = (typeof SETTINGS_NAMESPACES)[number];

export class QPSettingsNamespaceDto extends QPSerialDto {
  @IsString()
  @IsIn(SETTINGS_NAMESPACES)
  @ApiProperty({
    title: 'namespace',
    description: 'Android settings namespace',
    enum: SETTINGS_NAMESPACES,
    example: 'global',
    required: true,
  })
  namespace!: SettingsNamespace;
}

export class QPSettingsKeyDto extends QPSettingsNamespaceDto {
  @IsString()
  @Matches(/^[a-zA-Z0-9._-]+$/)
  @ApiProperty({
    title: 'key',
    description: 'Android setting key',
    example: 'animator_duration_scale',
    required: true,
  })
  key!: string;
}

export class SetSettingBodyDto {
  @IsString()
  @ApiProperty({
    title: 'value',
    description: 'New value for the Android setting',
    example: '0.5',
    required: true,
  })
  value!: string;
}
