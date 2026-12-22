import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { NotificationRepository } from '@marketplace/entities/notification/data-access';
import {
  Notification,
  NotificationDraft,
  canNotificationBecome,
  selectNotifications,
} from '@marketplace/entities/notification/model';
import { notificationMother } from './notification.mother';

/**
 * Keeps notifications in memory and really lists, finds and changes them.
 * Tell it what there is with `setNotifications()`.
 */
@Service({ autoProvided: false })
export class NotificationRepositoryFake
  implements Pick<NotificationRepository, keyof NotificationRepository>
{
  private items: readonly Notification[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setNotifications(items: readonly Notification[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getNotifications(): readonly Notification[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Notification>> {
    this.check();
    return selectNotifications(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Notification[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Notification> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no notification ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: NotificationDraft): Promise<Notification> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = notificationMother.build({
      status: 'unread',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<NotificationDraft>,
  ): Promise<Notification> {
    const before = await this.get(id);
    if (changes.status && !canNotificationBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideNotificationRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    NotificationRepositoryFake,
    {
      provide: NotificationRepository,
      useExisting: NotificationRepositoryFake,
    },
  ]);
}
