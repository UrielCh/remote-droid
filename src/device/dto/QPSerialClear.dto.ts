import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsString } from 'class-validator';
import { QPSerialDto } from './QPSerial.dto.js';

export class QPSerialClearDto extends QPSerialDto {
  @ApiProperty({
    title: 'package name',
    description: 'package that will be clear.',
    required: true,
  })
  @Transform(({ value }) => (Array.isArray(value) ? value.join('/') : value))
  @IsString()
  public package!: string;
}
