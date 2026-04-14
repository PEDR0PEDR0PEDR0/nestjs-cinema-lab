import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAddressDto {
  @ApiProperty({ example: 'Rua das Flores' })
  @IsNotEmpty()
  @IsString()
  street!: string;

  @ApiProperty({ example: 123, type: Number }) // 🔥 força Swagger
  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  number!: number;

  @ApiProperty({ example: 'São Paulo' })
  @IsNotEmpty()
  @IsString()
  city!: string;

  @ApiProperty({ example: 'SP' })
  @IsNotEmpty()
  @IsString()
  state!: string;

  @ApiProperty({ example: '12345-000' })
  @IsNotEmpty()
  @IsString()
  zipCode!: string;

  @ApiProperty({ example: 'ID_DO_USER_AQUI' })
  @IsNotEmpty()
  @IsString()
  userId!: string;
}