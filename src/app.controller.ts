import { Controller, Get, Param, Query, Req, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { Request, Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get(':id')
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

  @Get(':id')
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
