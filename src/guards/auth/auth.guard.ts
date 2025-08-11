import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { GrdController } from '../../grd/grd.controller';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    //  Limit controller access
    const controller = context.getClass();
    if (controller !== GrdController) {
      throw new UnauthorizedException(
        'This route is only accessible from the GrdController',
      );
    }
    return true;
  }
}
