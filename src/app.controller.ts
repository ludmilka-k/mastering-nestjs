/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Controller,
  Get,
  Header,
  HttpCode,
  HttpStatus,
  Param,
  Query,
  Render,
  Req,
  Res,
} from '@nestjs/common';
import { AppService } from './app.service';
import { Request, Response } from 'express';
import { ProductService } from './mysql/product/product.service';
// import { products } from './mysql/product/product'; // hard-corded data

@Controller('mystore')
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly productService: ProductService,
  ) {}

  @Get('home')
  @Render('home')
  async renderPage(@Req() req: Request) {
    const products = await this.productService.getAll();
    return { products, isLoggedIn: global.isLoggedIn };
  }

  @Get('add-product')
  @Render('add-product')
  renderAddProductPage(@Req() req: Request) {
    return { isLoggedIn: global.isLoggedIn };
  }

  @Get('sign-up')
  @Render('sign-up')
  renderSignUpPage(@Req() req: Request, @Query('message') message: string) {
    return { isLoggedIn: global.isLoggedIn, message };
  }

  @Get()
  @Header('Content-Type', 'text/html')
  getHello(): string {
    return this.appService.getHello();
  }

  @Get()
  @HttpCode(HttpStatus.BAD_GATEWAY)
  getAll() {
    return { status: HttpStatus.BAD_GATEWAY };
    /**
     * ENUM - Typescript concept, set of named constant
     * @HttpCode(HttpStatus.CONTINUE) = 100
     * @HttpCode(HttpStatus.SWITCHING_PROTOCOLS) = 101
     * @HttpCode(HttpStatus.PROCESSING) = 102
     * @HttpCode(HttpStatus.EARLYHINTS) = 103
     * @HttpCode(HttpStatus.OK) = 200
     * @HttpCode(HttpStatus.CREATED) = 201
     * @HttpCode(HttpStatus.ACCEPTED = 202
     * @HttpCode(HttpStatus.NON_AUTHORITATIVE_INFORMATION) = 203
     * @HttpCode(HttpStatus.NO_CONTENT) = 204
     * @HttpCode(HttpStatus.RESET_CONTENT) = 205
     * @HttpCode(HttpStatus.PARTIAL_CONTENT) = 206
     * @HttpCode(HttpStatus.AMBIGUOUS) = 300
     * @HttpCode(HttpStatus.MOVED_PERMANENTLY) = 301
     * @HttpCode(HttpStatus.FOUND) = 302
     * @HttpCode(HttpStatus.SEE_OTHER) = 303
     * @HttpCode(HttpStatus.NOT_MODIFIED) = 304
     * @HttpCode(HttpStatus.TEMPORARY_REDIRECT) = 307
     * @HttpCode(HttpStatus.PERMANENT_REDIRECT) = 308
     * @HttpCode(HttpStatus.BAD_REQUEST) = 400
     * @HttpCode(HttpStatus.UNAUTHORIZED) = 401
     * @HttpCode(HttpStatus.PAYMENT_REQUIRED) = 402
     * @HttpCode(HttpStatus.FORBIDDEN) = 403
     * @HttpCode(HttpStatus.NOT_FOUND) = 404
     * @HttpCode(HttpStatus.METHOD_NOT_ALLOWED) = 405
     * @HttpCode(HttpStatus.NOT_ACCEPTABLE) = 406
     * @HttpCode(HttpStatus.PROXY_AUTHENTICATION_REQUIRED) = 407
     * @HttpCode(HttpStatus.REQUEST_TIMEOUT) = 408
     * @HttpCode(HttpStatus.CONFLICT) = 409
     * @HttpCode(HttpStatus.GONE) = 410
     * @HttpCode(HttpStatus.LENGTH_REQUIRED) = 411
     * @HttpCode(HttpStatus.PRECONDITION_FAILED) = 412
     * @HttpCode(HttpStatus.PAYLOAD_TOO_LARGE) = 413
     * @HttpCode(HttpStatus.URI_TOO_LONG) = 414
     * @HttpCode(HttpStatus.UNSUPPORTED_MEDIA_TYPE) = 415
     * @HttpCode(HttpStatus.REQUESTED_RANGE_NOT_SATISFIABLE) = 416
     * @HttpCode(HttpStatus.EXPECTATION_FAILED) = 417
     * @HttpCode(HttpStatus.I_AM_A_TEAPOT) = 418
     * @HttpCode(HttpStatus.MISDIRECTED) = 421
     * @HttpCode(HttpStatus.UNPROCESSABLE_ENTITY) = 422
     * @HttpCode(HttpStatus.FAILED_DEPENDENCY) = 424
     * @HttpCode(HttpStatus.PRECONDITION_REQUIRED) = 428
     * @HttpCode(HttpStatus.TOO_MANY_REQUESTS) = 429
     * @HttpCode(HttpStatus.INTERNAL_SERVER_ERROR) = 500
     * @HttpCode(HttpStatus.NOT_IMPLEMENTED) = 501
     * @HttpCode(HttpStatus.BAD_GATEWAY) = 502
     * @HttpCode(HttpStatus.SERVICE_UNAVAILABLE) = 503
     * @HttpCode(HttpStatus.GATEWAY_TIMEOUT) = 504
     * @HttpCode(HttpStatus.HTTP_VERSION_NOT_SUPPORTED) = 505
     */
  }

  @Get('error/:id')
  fetchReq(@Req() req: Request, @Res() res: Response) {
    const { id } = req.params;
    const queryParams = req.query;
    const userAgent = req.headers['user-agent'];
    return res.status(500).send(`
       <script>
            console.log("Id: ", "${id}");
            console.log("Query Params: ", ${JSON.stringify(queryParams)});
            console.log("User Agent: ", "${userAgent}");
        </script>
    `);
  }

  @Get('ok/:id')
  fetchQuery(
    @Param('id') id: string,
    @Query('name') name: string,
    @Query('age') age: number,
  ) {
    return {
      Id: `${id}`,
      Name: `${name}`,
      Age: `${age}`,
    };
  }
}
