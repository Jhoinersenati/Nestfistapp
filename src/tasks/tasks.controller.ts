import {Delete, Param, Body, Controller, Get, Post, Put} from '@nestjs/common';
import { TasksService } from './tasks.service'
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';

@Controller('tasks')
export class TasksController {
    constructor(private tasksService: TasksService ) {}

    @Get()
    getALLTasks(){
    return this.tasksService.getALLTasks();
    }

   @Post()
   createTask(@Body() newTask: CreateTaskDto){
    return this.tasksService.createTask(newTask.title, newTask.description)

   }
    @Delete(':id')
   deleteTask(@Param('id') id: string) {
        this.tasksService.deleteTask(id)
   }
   @Put(':id')
   updateTask(@Param("id") id: string, @Body() updateFields: UpdateTaskDto) {
     return this.tasksService.updateTask(id, updateFields)
   }
}
