import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatEvent } from '@repo/types';
import type { MessagePayload } from '@repo/types';
import { SentimentService } from '../sentiment/sentiment.service'; // <--- Import Service

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly sentimentService: SentimentService) {} 

  @SubscribeMessage(ChatEvent.SEND_MESSAGE)
  async handleMessage( 
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: MessagePayload,
  ): Promise<void> {
    console.log('1. Nhận tin nhắn:', payload.content);

    const sentiment = await this.sentimentService.analyze(payload.content);
    console.log('2. Kết quả AI:', sentiment);

    const enrichedPayload = {
      ...payload,
      socketId: client.id,
      timestamp: new Date().toISOString(),
      sentiment: sentiment, 
    };

    this.server.emit(ChatEvent.RECEIVE_MESSAGE, enrichedPayload);
  }
}