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

@Module({
  imports: [ProductsModule],
  controllers: [
    AppController,
    ProductsController,
    PipesController,
    AuthController,
    MwController,
  ],
  providers: [AppService, ProductsService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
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
  }
}
