import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { PartnerLoader } from '@marketplace/entities/partner/data-access';
import { Partner } from '@marketplace/entities/partner/model';
import { TaskLoader } from '@marketplace/entities/task/data-access';
import { Task } from '@marketplace/entities/task/model';

/** Finds what the assessors of a page show. */
@Service()
export class AssessorsStore {
  private readonly partnersLoader = inject(PartnerLoader);
  private readonly tasksLoader = inject(TaskLoader);

  partners(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Partner> | undefined> {
    return this.partnersLoader.list(request);
  }

  partner(id: () => string | undefined): ResourceRef<Partner | undefined> {
    return this.partnersLoader.one(id);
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
