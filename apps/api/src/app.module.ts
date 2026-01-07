import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios'; 
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChatGateway } from './chat/chat.gateway';
import { SentimentService } from './sentiment/sentiment.service'; 

@Module({
  imports: [HttpModule], 
  controllers: [AppController],
  providers: [
    AppService, 
    ChatGateway, 
    SentimentService
  ],
})
export class AppModule {}