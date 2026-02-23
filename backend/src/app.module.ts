import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'dacc3012',
      database: 'nest_crud',
      autoLoadEntities: true, // debe estar en true
      synchronize: true,
    }),
    TasksModule,
  ],
})
export class AppModule { }
