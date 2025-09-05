import {
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  Post,
  Redirect,
  Render,
  Req,
  Res,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDTO } from 'src/mysql/dto/user.dto';
import { Request, Response } from 'express';

@Controller('/mysql/user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('login')
  @Render('login')
  renderLogin(@Req() req: Request) {
    const isLoggedIn = req.session.isLoggedIn || 'false';
    return { isLoggedIn };
  }

  @Get('logout')
  @Redirect('/mystore/home')
  userLogout(@Res() res: Response, @Req() req: Request) {
    req.session.destroy((err) => {
      if (err) {
        throw new InternalServerErrorException('Failed to destroy session');
      }
    });
    res.clearCookie('connect.sid');
  }

  @Post('sign-up')
  @Redirect('/mystore/home')
  async signUp(@Body() newUser: UserDTO) {
    return await this.userService.createUser(newUser);
  }

  @Post('login')
  async userLogin(
    @Body() body: UserDTO,
    @Res() res: Response,
    @Req() req: Request,
  ) {
    const { username, password } = body;

    const user = await this.userService.findUserByUsername(username);
    if (user) {
      if (user.password === password) {
        req.session.isLoggedIn = 'true';
        return res.redirect('/mystore/home');
      } else {
        req.session.isLoggedIn = 'invalidPassword';
        return res.redirect('/mysql/user/login');
      }
    } else {
      req.session.isLoggedIn = 'invalidUsername';
      return res.redirect('/mysql/user/login');
    }
  }
}
