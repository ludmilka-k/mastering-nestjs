import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AuthDto } from './authDto';
import { PhoneAuth } from './customPipe/phoneAuth';
import { CustomPipe } from './customPipe/customPipe';

@Controller('auth')
export class AuthController {
  @Post('register')
  @UsePipes(ValidationPipe, PhoneAuth)
  register(@Body() userData: AuthDto) {
    return {
      data: userData,
    };
  }

  @Post('login')
  @UsePipes(new ValidationPipe(), new CustomPipe())
  loginUser(
    @Body('name') name: string,
    @Body('email') email: string,
    @Body('dob') dob: Date,
  ) {
    return { name, email, dob };
  }

  @Get('login/:id')
  @UsePipes(new CustomPipe())
  getId(@Param('id') id: number) {
    return {
      data: id,
    };
  }
}
