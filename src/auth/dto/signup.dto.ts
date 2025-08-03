import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { UserRole } from '../../user/user.entity';
import { ApiProperty } from '@nestjs/swagger';

export class SignupDto {
  @ApiProperty({ example: 'user' })
  @IsString()
  username: string;

  @ApiProperty({ example: 'user@gmail.com' })
  @IsString()
  email: string;

  @ApiProperty({ example: 'user@123' })
  @IsString()
  password: string;

  @ApiProperty({ example: UserRole.USER })
  @IsEnum(UserRole)
  role: UserRole;
}
