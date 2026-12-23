import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CoverLoader } from '@marketplace/entities/cover/data-access';
import { Cover } from '@marketplace/entities/cover/model';
import { NotificationLoader } from '@marketplace/entities/notification/data-access';
import { Notification } from '@marketplace/entities/notification/model';

/** Finds what the renewals desk of a page show. */
@Service()
export class RenewalsDeskStore {
  private readonly coversLoader = inject(CoverLoader);
  private readonly notificationsLoader = inject(NotificationLoader);

  covers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Cover> | undefined> {
    return this.coversLoader.list(request);
  }

  cover(id: () => string | undefined): ResourceRef<Cover | undefined> {
    return this.coversLoader.one(id);
  }

  notifications(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Notification> | undefined> {
    return this.notificationsLoader.list(request);
  }

  notification(
    id: () => string | undefined,
  ): ResourceRef<Notification | undefined> {
    return this.notificationsLoader.one(id);
  }
}
