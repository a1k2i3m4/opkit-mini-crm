import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Req,
    UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
    constructor(private readonly tasksService: TasksService) {}

    @Get()
    findAll(@Req() req: Request) {
        return this.tasksService.findAll(req['user'].sub);
    }

    @Post()
    create(@Req() req: Request, @Body() dto: CreateTaskDto) {
        return this.tasksService.create(req['user'].sub, dto);
    }

    @Patch(':id')
    update(
        @Req() req: Request,
        @Param('id') id: string,
        @Body() dto: UpdateTaskDto,
    ) {
        return this.tasksService.update(req['user'].sub, id, dto);
    }

    @Delete(':id')
    remove(@Req() req: Request, @Param('id') id: string) {
        return this.tasksService.remove(req['user'].sub, id);
    }
}