import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { TestInterceptor } from '../interceptors/test/test.interceptor';
import { ResponseTransformInterceptor } from '../interceptors/response-transform/response-transform.interceptor';

@Controller('itc')
export class ItcController {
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
}
