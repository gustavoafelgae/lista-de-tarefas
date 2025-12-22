// src/tasks/tasks.module.ts
import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { PrismaService } from '../prisma.service'; // Importe o serviço aqui

@Module({
  controllers: [TasksController],
  providers: [TasksService, PrismaService], // Adicione o PrismaService aqui
})
export class TasksModule {}
