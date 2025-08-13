/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable()
export class UserDataTransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        if (Array.isArray(data)) {
          return data.map((user) => this.transformUser(user));
        } else if (data && typeof data === 'object') {
          return this.transformUser(data);
        }
        return data;
      }),
      // catchError(() =>
      //   throwError(() => new NotFoundException('Please give a valid id')),
      // ),
    );
  }

  private transformUser(user: any): any {
    const { password, ...result } = user; // hidden password
    return result;
  }
}
