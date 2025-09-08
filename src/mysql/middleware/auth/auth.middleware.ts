/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';
import { JwtService } from '@nestjs/jwt';

global.isLoggedIn = 'init';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) {}

  use(req: Request, res: Response, next: () => void) {
    const token = req.session.token;
    const publicPaths = [
      '/mysql/user/login',
      '/mysql/user/sign-up',
      '/mysql/user/logout',
    ];

    if (publicPaths.includes(req.path)) {
      return next();
    }

    if (token) {
      try {
        const decodedToken = this.jwtService.verify(token);
        req.user = decodedToken;
        global.isLoggedIn = 'true';
        next();
      } catch (err) {
        console.error(err);
        if (global.isLoggedIn === 'init') {
          next();
        } else {
          global.isLoggedIn = 'false';
          return res.redirect('/mysql/user/login');
        }
      }
    } else {
      global.isLoggedIn = 'false';
      return res.redirect('/mysql/user/login');
    }
  }
}
