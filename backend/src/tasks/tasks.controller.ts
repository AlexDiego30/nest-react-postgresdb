import { Controller, Get, Post, Patch, Delete, Param, Body, NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  async getAll() {
    return await this.tasksService.findAll();
  }

  @Post()
  async create(@Body('title') title: string) {
    return await this.tasksService.create(title);
  }

  @Patch(':id')
  async toggle(@Param('id') id: string, @Body('completed') completed: boolean) {
    const task = await this.tasksService.toggle(+id, completed);
    if (!task) throw new NotFoundException(`Tarea con id ${id} no encontrada`);
    return task;
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const deleted = await this.tasksService.remove(+id);
    if (!deleted) throw new NotFoundException(`Tarea con id ${id} no encontrada`);
    return { message: 'Tarea eliminada', task: deleted };
  }
}
