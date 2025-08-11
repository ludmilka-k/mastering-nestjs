/* eslint-disable @typescript-eslint/no-unused-vars */
import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDTO } from './UserDTO/user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  createUser(@Body() userDto: UserDTO) {
    return `User created successfully: ${new Date().toISOString()}`;
  }

  @Get()
  getAllUsers(): UserDTO[] {
    return this.userService.getAllUsers();
  }
}
