/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { ItcService } from '../../itc/itc.service';

@Injectable()
export class AuthInterceptor implements NestInterceptor {
  constructor(private readonly itcService: ItcService) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const token = req.headers.authorization;

    if (!token) {
      throw new UnauthorizedException('Missing authorization token');
    }

    const userId = +req.params.id;
    const user = this.itcService.findOne(userId);

    if (!user || user.password !== token) {
      throw new UnauthorizedException('Invalid token, given id does not exist');
    }
    return next.handle();
  }
}
