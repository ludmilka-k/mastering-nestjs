import { Body, Controller, Post, Redirect } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDTO } from 'src/mysql/dto/user.dto';

@Controller('/mysql/user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('sign-up')
  @Redirect('/mystore/home')
  async signUp(@Body() newUser: UserDTO) {
    return await this.userService.createUser(newUser);
  }
}
