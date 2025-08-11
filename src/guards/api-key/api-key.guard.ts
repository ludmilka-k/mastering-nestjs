/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { GrdService } from '../../grd/grd.service';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly grdService: GrdService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const apiKey = req.headers?.api_key;

    const customer = this.grdService.getCustomer(apiKey);

    if (!customer) {
      throw new UnauthorizedException('Invalid API key');
    }
    req.customer = customer;
    return true;
  }
}
