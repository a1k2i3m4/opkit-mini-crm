import {
    MessageBody,
    SubscribeMessage,
    WebSocketGateway,
    WebSocketServer,
} from '@nestjs/websockets';

import { Server } from 'socket.io';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
})
export class TasksGateway {
    @WebSocketServer()
    server: Server;

    emitTaskStatusChanged(taskId: string, status: string) {
        this.server.emit('task-status-changed', {
            id: taskId,
            status,
            timestamp: new Date().toISOString(),
        });
    }

    @SubscribeMessage('ping')
    handlePing(@MessageBody() data: string) {
        return {
            event: 'pong',
            data,
        };
    }
}