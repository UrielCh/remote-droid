import { ApiProperty } from '@nestjs/swagger';
import { IsString, Matches } from 'class-validator';
import { QPSerialDto } from './QPSerial.dto.js';

export class QPPackageDto extends QPSerialDto {
  @IsString()
  @Matches(/^[a-zA-Z0-9._]+$/)
  @ApiProperty({
    title: 'package',
    description: 'Android application package name',
    example: 'com.android.chrome',
    required: true,
  })
  package!: string;
}
