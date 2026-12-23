import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { PlanLoader } from '@marketplace/entities/plan/data-access';
import { Plan } from '@marketplace/entities/plan/model';
import { TaskLoader } from '@marketplace/entities/task/data-access';
import { Task } from '@marketplace/entities/task/model';

/** Finds what the peak readiness of a page show. */
@Service()
export class PeakReadinessStore {
  private readonly plansLoader = inject(PlanLoader);
  private readonly tasksLoader = inject(TaskLoader);

  plans(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Plan> | undefined> {
    return this.plansLoader.list(request);
  }

  plan(id: () => string | undefined): ResourceRef<Plan | undefined> {
    return this.plansLoader.one(id);
  }

  tasks(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Task> | undefined> {
    return this.tasksLoader.list(request);
  }

  task(id: () => string | undefined): ResourceRef<Task | undefined> {
    return this.tasksLoader.one(id);
  }
}
