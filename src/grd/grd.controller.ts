/* eslint-disable @typescript-eslint/no-unsafe-return */
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../guards/auth/auth.guard';
import { SwitchGuard } from '../guards/switch/switch.guard';
import { GrdService } from './grd.service';

@Controller('grd')
export class GrdController {
  constructor(private readonly grdService: GrdService) {}
  @Get('users')
  @UseGuards(AuthGuard)
  getUsers() {
    return this.grdService.getUsers();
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
}
