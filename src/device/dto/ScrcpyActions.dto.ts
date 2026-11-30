import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean } from 'class-validator';
import { TRUE_VALUE } from '../../common/validator/isBoolean.js';

export class NotificationPanelDto {
  @IsBoolean()
  @Transform((value) => TRUE_VALUE.has(value.value))
  @ApiProperty({
    title: 'open',
    description: 'True to expand notification panel, false to collapse panels',
    type: Boolean,
    example: true,
    required: true,
  })
  open = true;
}

export class ScreenPowerDto {
  @IsBoolean()
  @Transform((value) => TRUE_VALUE.has(value.value))
  @ApiProperty({
    title: 'on',
    description: 'True for normal physical display power, false to turn physical screen off while mirroring',
    type: Boolean,
    example: false,
    required: true,
  })
  on = true;
}
