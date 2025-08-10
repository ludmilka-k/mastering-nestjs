/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Body, Get, Controller, Post, Req } from '@nestjs/common';

@Controller('mw')
export class MwController {
  @Get()
  getToken(@Req() req: Request) {
    const token = req['token'];
    return { message: 'Access Authorized ', token };
  }

  @Get('getToken')
  checkToken(@Req() req: Request) {
    const token = req['token'];
    return { message: 'Access Authorized', token };
  }

  @Get('client')
  checkContentType() {
    return { message: 'Welcome to /client  route' };
  }

  @Get('customer/route1')
  route1(@Req() req: Request) {
    return {
      contentType: req.headers['content-type'],
      message: 'This is Route1 under /customer',
    };
  }
  @Get('customer/route2')
  route2(@Req() req: Request) {
    return {
      contentType: req.headers['content-type'],
      message: 'This is Route2 under /customer',
    };
  }

  @Post('customer/route3')
  route3(@Req() req: Request) {
    return {
      contentType: req.headers['content-type'],
      message: 'This is Route3 under /customer',
    };
  }

  @Post()
  createMsg(@Body() msg: string) {
    console.log(msg);
    return 'Message received successfully';
  }

  @Post('convert')
  createBody(@Body() body: any) {
    return body;
  }

  @Post('multiple')
  createMultipleData(@Body() data: any) {
    return data;
  }

  @Post('global')
  createData(@Body() data: any) {
    return data;
  }
}
