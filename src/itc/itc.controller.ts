import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { TestInterceptor } from '../interceptors/test/test.interceptor';
import { ResponseTransformInterceptor } from '../interceptors/response-transform/response-transform.interceptor';
import { ItcService } from './itc.service';
import { UserDataTransformInterceptor } from '../interceptors/user-data-transform/user-data-transform.interceptor';
import { AuthInterceptor } from '../interceptors/auth/auth.interceptor';

@Controller('itc')
export class ItcController {
  constructor(private readonly itcService: ItcService) {}
  @Get('all')
  @UseInterceptors(TestInterceptor)
  getAll() {
    return 'Interceptor executed';
  }

  @Get('get')
  @UseInterceptors(ResponseTransformInterceptor)
  getData() {
    return { message: 'This is the response data' };
  }

  @Get(':id')
  @UseInterceptors(AuthInterceptor, UserDataTransformInterceptor)
  findOne(@Param('id') id: string) {
    const user = this.itcService.findOne(+id);
    if (!user) {
      throw new NotFoundException('Invalid id');
    }
    return user;
  }

  @Post('create')
  @UseInterceptors(UserDataTransformInterceptor)
  create(@Body() userData: any) {
    this.itcService.addUser(userData);
    return 'User added successfully';
  }
}
