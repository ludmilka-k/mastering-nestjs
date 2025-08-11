/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class SwitchGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    // const userAgent = req.headers['user-agent'];
    // console.log('userAgent', userAgent);
    // return true;
    return req.headers?.authorization === 'Valid_Token';
  }
}
