import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import {TasksGateway} from "./gateway/tasks.gateway";

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
    }),
  ],
  controllers: [TasksController],
  providers: [TasksService,TasksGateway],
})
export class TasksModule {}