import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Task } from '@marketplace/entities/task/model';
import { TaskRepository } from './task-repository';

/** Loads tasks for a page, and follows what is asked for. */
@Service()
export class TaskLoader extends KindLoader<Task> {
  protected readonly repository = inject(TaskRepository);
}
