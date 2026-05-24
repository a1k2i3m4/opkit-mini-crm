import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskStatus } from '@prisma/client';
import { TasksGateway } from './gateway/tasks.gateway';

@Injectable()
export class TasksService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly tasksGateway: TasksGateway,
) {}

    findAll(userId: string) {
        return this.prisma.task.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }

    create(userId: string, dto: CreateTaskDto) {
        return this.prisma.task.create({
            data: {
                title: dto.title,
                description: dto.description,
                userId,
            },
        });
    }

    async update(userId: string, taskId: string, dto: UpdateTaskDto) {
        const task = await this.prisma.task.findFirst({
            where: {
                id: taskId,
                userId,
            },
        });

        if (!task) {
            throw new NotFoundException('Task not found');
        }

        const updatedTask = await this.prisma.task.update({
            where: { id: taskId },
            data: dto,
        });

        if (dto.status && dto.status !== task.status) {
            this.tasksGateway.emitTaskStatusChanged(updatedTask.id, updatedTask.status);
        }

        return updatedTask;
    }

    async remove(userId: string, taskId: string) {
        const task = await this.prisma.task.findFirst({
            where: {
                id: taskId,
                userId,
            },
        });

        if (!task) {
            throw new NotFoundException('Task not found');
        }

        await this.prisma.task.delete({
            where: { id: taskId },
        });

        return { success: true };
    }
}