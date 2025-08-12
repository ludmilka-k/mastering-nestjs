/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../guards/auth/auth.guard';
import { SwitchGuard } from '../guards/switch/switch.guard';
import { GrdService } from './grd.service';
import { ApiKeyGuard } from '../guards/api-key/api-key.guard';
import { RoleGuard } from '../guards/role/role.guard';
import { Roles } from '../customDecorators/roles.decorator';
import { Role } from '../enum/roles.enum';

@Controller('grd')
@UseGuards(ApiKeyGuard)
export class GrdController {
  constructor(private readonly grdService: GrdService) {}
  @Get('users')
  @UseGuards(AuthGuard)
  getUsers() {
    return this.grdService.getUsers();
  }

  @Get('customer')
  // @SetMetadata('roles', ['admin']) // Custom metadata
  @Roles(Role.ADMIN, Role.USER) // Custom decorator
  @UseGuards(RoleGuard)
  getCustomer(@Req() req: any) {
    const data = req.customer;
    const { apiKey, ...customerData } = data;
    return `${data.name} data: ${JSON.stringify(customerData, null, 2)}`;
  }

  @Get('switch')
  @UseGuards(SwitchGuard)
  getData() {
    return 'Access Granted';
  }

  @Get(':id/:name')
  @UseGuards(AuthGuard)
  getValue(
    @Param('id') id: string,
    @Param('name') name: string,
    @Query() query: string,
  ) {
    return { id, name, query };
  }

  @Post('create')
  @UseGuards(AuthGuard)
  create(@Body() data: any) {
    return data;
  }

  @Post('add')
  @UseGuards(RoleGuard)
  @Roles(Role.ADMIN)
  add(@Body() customerData: any) {
    this.grdService.addCustomer(customerData);
    return 'Successfully Added';
  }
}
