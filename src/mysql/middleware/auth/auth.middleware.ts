/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) {}

  use(req: Request, res: Response, next: () => void) {
    const token = req.session.token;

    try {
      const decodedToken = this.jwtService.verify(token);
      console.log(decodedToken);
    } catch (err) {
      console.error(err);
      return res.redirect('/mysql/user/login');
    }

    next();
  }
}
