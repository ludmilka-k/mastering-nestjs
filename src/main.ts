/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-require-imports */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
// import { GrdService } from './grd/grd.service';
// import { RoleGuard } from './guards/role/role.guard';
// import { ApiKeyGuard } from './guards/api-key/api-key.guard';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import * as methodOverride from 'method-override';
import * as cookieParser from 'cookie-parser';
import * as session from 'express-session';
const MySQLStore = require('express-mysql-session')(session);
// import { UserDataTransformInterceptor } from './interceptors/user-data-transform/user-data-transform.interceptor';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  // const reflector = app.get(Reflector);
  // const grdService = app.get(GrdService);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );

  app.setBaseViewsDir(join(__dirname, '..', 'views'));
  app.useStaticAssets(join(__dirname, '..', 'public'));
  app.use(methodOverride('_method'));

  const options = {
    connectionLimit: 10,
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '',
    database: 'nestmysql',
    createDatabaseTable: true,
  };
  const sessionStore = new MySQLStore(options);

  app.use(
    session({
      secret: 'It is a secret',
      resave: false,
      saveUninitialized: false,
      store: sessionStore,
    }),
  );
  app.use(cookieParser());
  app.setViewEngine('ejs');

  // app.useGlobalGuards(new RoleGuard(reflector), new ApiKeyGuard(grdService));
  // app.useGlobalInterceptors(new UserDataTransformInterceptor());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
