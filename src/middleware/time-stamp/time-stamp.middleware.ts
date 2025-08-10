/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';

@Injectable()
export class TimeStampMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: () => void) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}]`);
  }
}
