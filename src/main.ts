import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { GrdService } from './grd/grd.service';
import { RoleGuard } from './guards/role/role.guard';
import { ApiKeyGuard } from './guards/api-key/api-key.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const reflector = app.get(Reflector);
  const grdService = app.get(GrdService);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );

  app.useGlobalGuards(new RoleGuard(reflector), new ApiKeyGuard(grdService));

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
