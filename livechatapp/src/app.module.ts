import { Module } from '@nestjs/common';
import { ChatGateway } from './chat/chat';

@Module({
  imports: [],
  controllers: [],
  providers: [ChatGateway],
})
export class AppModule { }
