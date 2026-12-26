import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { TaskRepository } from '@marketplace/entities/task/data-access';
import { Task, TaskDraft, TASK_KIND } from '@marketplace/entities/task/model';
import { taskMother } from './task.mother';

/** Keeps tasks in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class TaskRepositoryFake extends KindRepositoryFake<Task, TaskDraft> {
  readonly kind = TASK_KIND;
  protected readonly mother = taskMother;
}

export function provideTaskRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    TaskRepositoryFake,
    { provide: TaskRepository, useExisting: TaskRepositoryFake },
  ]);
}
