import { Body, Controller, Delete, Get, Post, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {

    constructor(private readonly taskService: TasksService) { }

    @Get("all")
    getAllTasks() {
        return this.taskService.getAllTasks()
    }

    @Get()
    getSingleTask(@Query("id") id: string) {
        return this.taskService.getTaskById(id)
    }

    @Post("create")
    createTask(@Body() payload: { title: string, description: string }) {
        return this.taskService.createTask(payload.title, payload.description)
    }
    x
    @Delete("delete")
    deleteTask(@Query("id") id: string) {
        return this.taskService.deleteTask(id)
    }
}
