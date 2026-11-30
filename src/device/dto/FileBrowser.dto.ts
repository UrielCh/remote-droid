import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength } from 'class-validator';

export class QSFilePathDto {
  @IsString()
  @IsOptional()
  @ApiProperty({
    title: 'path',
    description: 'Absolute path on the Android device',
    example: '/sdcard',
    default: '/sdcard',
    required: false,
  })
  path = '/sdcard';
}

export class QSRequiredFilePathDto {
  @IsString()
  @MinLength(1)
  @ApiProperty({
    title: 'path',
    description: 'Absolute file path on the Android device',
    example: '/sdcard/Download/example.txt',
    required: true,
  })
  path!: string;
}

export class DeviceFileEntryDto {
  @ApiProperty({ example: 'Download' })
  name!: string;

  @ApiProperty({ example: '/sdcard/Download' })
  path!: string;

  @ApiProperty({ example: true })
  isDirectory!: boolean;

  @ApiProperty({ example: false })
  isSymbolicLink!: boolean;

  @ApiProperty({ example: 4096 })
  size!: number;

  @ApiProperty({ example: '2026-11-30T12:00:00.000Z' })
  mtime!: string;

  @ApiProperty({ example: 16877 })
  mode!: number;
}
