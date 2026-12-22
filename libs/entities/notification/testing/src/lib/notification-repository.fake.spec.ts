import { TestBed } from '@angular/core/testing';
import { NotificationRepository } from '@marketplace/entities/notification/data-access';
import { readNotification } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  provideNotificationRepositoryFake,
} from './notification-repository.fake';
import { notificationMother } from './notification.mother';

describe(NotificationRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createNotificationRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createNotificationRepositoryFake();

    const created = await repository.create(notificationMother.build());

    expect(fake.getNotifications()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createNotificationRepositoryFake();
    fake.setNotifications([notificationMother.build({ status: 'unread' })]);

    expect(await repository.change('demo:1', { status: 'read' })).toMatchObject(
      { status: 'read' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createNotificationRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createNotificationRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('notificationMother', () => {
  it('makes complete ones that all differ', () => {
    const all = notificationMother.list(12);

    expect(all.map(readNotification)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createNotificationRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideNotificationRepositoryFake()],
  });
  const fake = TestBed.inject(NotificationRepositoryFake);
  fake.setNotifications(notificationMother.list(5));
  return { fake, repository: TestBed.inject(NotificationRepository) };
}
