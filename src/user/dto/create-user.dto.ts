import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Pedro Santana' })
  @IsNotEmpty()
  @IsString()
  name!: string;

  @ApiProperty({ example: 'pedro@email.com' })
  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @ApiProperty({ example: '123456' })
  @IsNotEmpty()
  @IsString()
  password!: string;

  @ApiProperty({ example: 'a3adf8fa-6bba-44c2-b3af-ea4a78cc9337' })
  @IsNotEmpty()
  profileId!: string;
}