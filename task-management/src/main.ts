import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NextFunction, Request, Response } from 'express';
import { BookGuard } from './book/book.guard';


function GlobelMiddlewareOne(req: Request, res: Response, next: NextFunction) {
  console.log('Global Middleware One executed');
  next()
}
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(GlobelMiddlewareOne)
  // app.useGlobalGuards(new BookGuard)
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
