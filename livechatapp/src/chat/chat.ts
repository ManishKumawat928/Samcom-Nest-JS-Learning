import { MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Socket } from "socket.io";

@WebSocketGateway()
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    handleConnection(client: Socket) {
        console.log(`Connecting to ${client.id}`)
    }
    handleDisconnect(client: Socket) {
        console.log(`Disconnecting from ${client.id}`)
    }
    @WebSocketServer()
    server;

    // make a room
    @SubscribeMessage('message')
    handleMessage(@MessageBody() data: { userId: string, username: string, message: string }) {
        console.log('User sent message:', data.message);
        this.server.emit('recieve_message', data);
    }



}
