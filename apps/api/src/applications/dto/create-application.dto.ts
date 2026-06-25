import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { Drivetrain, Gender } from '../../generated/prisma/client';

const toBoolean = ({ value }: { value: unknown }) => value === true || value === 'true';

export class CreateApplicationDto {
  @ApiProperty()
  @IsString()
  competitionId: string;

  @ApiProperty()
  @IsString()
  disciplineId: string;

  @ApiProperty()
  @IsString()
  classId: string;

  @ApiProperty()
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  lastName: string;

  @ApiProperty()
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  firstName: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(80)
  middleName?: string;

  @ApiPropertyOptional({ enum: Gender })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @ApiProperty()
  @IsString()
  @MaxLength(120)
  city: string;

  @ApiProperty()
  @IsString()
  @MaxLength(40)
  phone: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(999)
  requestedStartNumber?: number;

  @ApiProperty()
  @IsString()
  @MaxLength(80)
  vehicleMake: string;

  @ApiProperty()
  @IsString()
  @MaxLength(120)
  vehicleModel: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(20)
  vehicleNumber?: string;

  @ApiProperty({ enum: Drivetrain })
  @IsEnum(Drivetrain)
  drivetrain: Drivetrain;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  @Min(20)
  @Max(3000)
  powerHp: number;

  @ApiProperty()
  @Type(() => Number)
  @IsInt()
  @Min(300)
  @Max(10000)
  massKg: number;

  @ApiProperty()
  @IsString()
  @MaxLength(80)
  tireBrand: string;

  @ApiProperty()
  @IsString()
  @MaxLength(120)
  tireModel: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(20)
  @Max(1000)
  tireTreadwear?: number;

  @ApiPropertyOptional({ default: false })
  @Transform(toBoolean)
  @IsBoolean()
  engineModified = false;

  @ApiPropertyOptional({ default: false })
  @Transform(toBoolean)
  @IsBoolean()
  forcedInduction = false;

  @ApiPropertyOptional({ default: false })
  @Transform(toBoolean)
  @IsBoolean()
  sportClutch = false;

  @ApiPropertyOptional({ default: false })
  @Transform(toBoolean)
  @IsBoolean()
  differentialLock = false;

  @ApiPropertyOptional({ default: false })
  @Transform(toBoolean)
  @IsBoolean()
  suspensionModified = false;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  modifications?: string;
}
