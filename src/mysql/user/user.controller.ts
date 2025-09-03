import {
  Body,
  Controller,
  Get,
  Post,
  Redirect,
  Render,
  Res,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDTO } from 'src/mysql/dto/user.dto';
import { Response } from 'express';

@Controller('/mysql/user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('login')
  @Render('login')
  renderLogin() {
    return null;
  }

  @Get('logout')
  @Redirect('/mystore/home')
  userLogout(@Res() res: Response) {
    res.cookie('isLoggedIn', 'false');
  }

  @Post('sign-up')
  @Redirect('/mystore/home')
  async signUp(@Body() newUser: UserDTO) {
    return await this.userService.createUser(newUser);
  }

  @Post('login')
  async userLogin(@Body() body: UserDTO, @Res() res: Response) {
    const { username, password } = body;

    const user = await this.userService.findUserByUsername(username);
    if (user && user.password === password) {
      res.cookie('isLoggedIn', 'true');
      return res.redirect('/mystore/home');
    } else {
      res.cookie('isLoggedIn', 'false');
      return res.redirect('/mysql/user/login');
    }
  }
}
