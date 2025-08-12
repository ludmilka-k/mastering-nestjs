/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { Role } from '../../enum/roles.enum';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const role = this.reflector.get<Role[]>('roles', context.getHandler());

    if (!role) {
      return true; // allow non-admin access certain route
    }

    const { customer } = context.switchToHttp().getRequest();
    if (!customer || !customer.role) {
      throw new ForbiddenException('Customer roles are missing');
    }

    const hasRole = role.some((roles) => customer.role.includes(roles));
    if (!hasRole) {
      throw new ForbiddenException('Access denied');
    }
    return true;
  }
}
