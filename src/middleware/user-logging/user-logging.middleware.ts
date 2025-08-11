/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';
import { UserService } from 'src/user/user.service';
import { UserDTO } from 'src/user/UserDTO/user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserLoggingMiddleware implements NestMiddleware {
  constructor(private readonly userService: UserService) {}

  async use(req: Request, res: Response, next: () => void) {
    if (req.body && req.body.name) {
      req.body.name = req.body.name.toUpperCase();
    }
    if (req.body && req.body.name && req.body.password) {
      const hashedPassword = await bcrypt.hash(req.body.password, 10);

      const createUserDTO: UserDTO = {
        name: req.body.name,
        password: hashedPassword,
        createdAt: new Date().toISOString(),
      };

      this.userService.createUser(createUserDTO);
    }
    next();
  }
}
