import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepo: Repository<Task>,
  ) {}

  findAll() {
    return this.taskRepo.find();
  }

  create(title: string) {
    const task = this.taskRepo.create({ title });
    return this.taskRepo.save(task);
  }

  async toggle(id: number, completed: boolean) {
    const task = await this.taskRepo.findOneBy({ id });
    if (!task) return null;
    task.completed = completed;
    return this.taskRepo.save(task);
  }

  async remove(id: number) {
  const task = await this.taskRepo.findOneBy({ id });
  if (!task) return null;
  return await this.taskRepo.remove(task);
}

}
