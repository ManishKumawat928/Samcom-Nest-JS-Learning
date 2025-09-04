import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ProductGuard } from './product/product.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.useGlobalGuards(new ProductGuard)
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
