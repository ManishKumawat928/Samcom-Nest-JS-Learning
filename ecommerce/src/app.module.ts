import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductModule } from './products/product.module';
import { ConfigModule } from '@nestjs/config';
import { CartModule } from './cart/cart.module';
import { MailModule } from './mail/mail.module';

@Module({
  imports: [
    ConfigModule.forRoot(
      {
        isGlobal: true,
        envFilePath: ".local.env"
      }
    )

    , MongooseModule.forRoot(process.env.MONGO_URL as string)
    , UsersModule, ProductModule, CartModule, MailModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
