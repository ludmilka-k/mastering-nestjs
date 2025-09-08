import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsController } from './products/products.controller';
import { ProductsService } from './products/products.service';
import { ProductsModule } from './products/products.module';
import { PipesController } from './pipes/pipes.controller';
import { AuthController } from './auth/auth.controller';
import { LoggingMiddleware } from './middleware/logging.middleware';
import { TokenMiddleware } from './middleware/token.middleware';
import { ContentTypeMiddleware } from './middleware/content-type.middleware';
import { MwController } from './mw/mw.controller';
import { convertMiddleware } from './middleware/convert.middleware';
import { RequestDetailsMiddleware } from './middleware/request-details/request-details.middleware';
import { UserLoggingMiddleware } from './middleware/user-logging/user-logging.middleware';
import { TimeStampMiddleware } from './middleware/time-stamp/time-stamp.middleware';
import { UserService } from './user/user.service';
import { UserController } from './user/user.controller';
import { GrdController } from './grd/grd.controller';
import { AuthGuard } from './guards/auth/auth.guard';
import { GrdService } from './grd/grd.service';
// import { APP_GUARD } from '@nestjs/core';
import { ApiKeyGuard } from './guards/api-key/api-key.guard';
import { RoleGuard } from './guards/role/role.guard';
import { ItcController } from './itc/itc.controller';
import { ItcService } from './itc/itc.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './mysql/entities/product';
import { ProductModule } from './mysql/product/product.module';
import { UserModule } from './mysql/user/user.module';
import { User } from './mysql/entities/user';
import { JwtModule } from '@nestjs/jwt';
import { AuthMiddleware } from './mysql/middleware/auth/auth.middleware';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'nestmysql',
      entities: [Product, User],
      synchronize: true,
    }),
    JwtModule.register({
      secret: 'It is a secret',
      signOptions: { expiresIn: '1h' },
    }),
    ProductsModule,
    ProductModule,
    UserModule,
  ],
  controllers: [
    AppController,
    ProductsController,
    PipesController,
    AuthController,
    MwController,
    UserController,
    GrdController,
    ItcController,
  ],
  providers: [
    AppService,
    ProductsService,
    UserService,
    GrdService,
    ItcService,
    AuthGuard,
    ApiKeyGuard,
    RoleGuard,
    // {
    //   provide: APP_GUARD, // Token
    //   useClass: ApiKeyGuard,
    // },
    // {
    //   provide: APP_GUARD,
    //   useClass: RoleGuard,
    // },
    // {
    //   provide: APP_INTERCEPTOR,
    //   useClass: AuthInterceptor,
    // },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .exclude(
        { path: 'mysql/user/login', method: RequestMethod.ALL },
        { path: 'mystore/sign-up', method: RequestMethod.ALL },
        { path: 'mysql/user/logout', method: RequestMethod.ALL },
        { path: 'mysql/user/sign-up', method: RequestMethod.POST },
      )
      .forRoutes('*');
    consumer.apply(UserLoggingMiddleware).forRoutes('user');
    consumer.apply(LoggingMiddleware).forRoutes('*'); // All
    consumer.apply(TokenMiddleware).forRoutes('mw/getToken'); // Route-specific Middleware
    consumer.apply(ContentTypeMiddleware).forRoutes('mw/client');
    consumer
      .apply(ContentTypeMiddleware)
      .exclude({
        path: 'mw/customer/route2', // Excluding route Middleware
        method: RequestMethod.GET,
      })
      // .forRoutes('mw/customer/*'); // Route Wildcards
      .forRoutes(MwController); // Controller-Driven route Middleware
    consumer.apply(convertMiddleware).forRoutes('mw/convert');
    consumer
      .apply(RequestDetailsMiddleware, TimeStampMiddleware)
      .forRoutes(MwController);
    consumer.apply(RequestDetailsMiddleware);
    // .forRoutes({ path: '*', method: RequestMethod.ALL }); // Global using Middleware
  }
}
