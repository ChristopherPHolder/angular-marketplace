import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideInboxFakes } from '@marketplace/communication/inbox/testing';
import { RealtimeFake } from '@marketplace/core/realtime/testing';
import { Notification } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import { NotificationsPage } from './notifications-page';

describe(NotificationsPage, () => {
  it('says when things happened, in words of who reads it', async () => {
    await openPage([
      told({
        title: 'You won: Comet',
        pattern: { text: 'You won: {title}', values: { title: 'Comet' } },
      }),
      told({ title: 'Sold', sentAt: '2020-01-01T12:00:00Z' }),
    ]);

    const today = await section('Today');
    expect(today.getByText('You won: Comet')).toBeInstanceOf(HTMLElement);
    expect((await section('Before that')).getByText('Sold')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('goes to what it is about, and then it isn’t new any more', async () => {
    const { statuses } = await openPage([
      told({ title: 'An offer', link: 'purchase/offers/offer/demo:7' }),
    ]);

    const link = await screen.findByRole('link', { name: 'An offer' });
    expect(link.getAttribute('href')).toBe(
      '/wheels/purchase/offers/offer/demo:7',
    );
    await userEvent.click(link);

    await expect.poll(statuses).toEqual(['read']);
  });

  it('leads nowhere when the market doesn’t have that', async () => {
    await openPage([told({ title: 'Gone', link: 'fleet/vehicles/demo:7' })]);

    await screen.findByText('Gone');
    expect(screen.queryByRole('link', { name: 'Gone' })).toBeNull();
  });

  it('marks everything as read', async () => {
    const { statuses } = await openPage([told(), told(), told()]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark everything as read' }),
    );

    await expect.poll(statuses).toEqual(['read', 'read', 'read']);
  });

  it('puts one away, and takes it back', async () => {
    const { statuses } = await openPage([told({ title: 'An offer' })]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Put away' }),
    );
    await expect.poll(statuses).toEqual(['archived']);
    expect(screen.queryByText('An offer')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));

    await expect.poll(statuses).toEqual(['read']);
    expect(await screen.findByText('An offer')).toBeInstanceOf(HTMLElement);
  });

  it('shows only the new ones when asked', async () => {
    await openPage([
      told({ title: 'Fresh' }),
      told({ title: 'Seen', status: 'read' }),
    ]);
    await screen.findByText('Seen');

    await userEvent.click(screen.getByRole('radio', { name: /New/ }));

    await expect.poll(() => screen.queryByText('Seen')).toBeNull();
    expect(screen.getByText('Fresh')).toBeInstanceOf(HTMLElement);
  });

  it('shows what comes in, and nothing that somebody else was told', async () => {
    await openPage([]);
    await screen.findByText('Nothing has happened yet');

    TestBed.inject(NotificationRepositoryFake).set([
      told({ title: 'For me' }),
      told({ title: 'For Milo', recipientId: 'demo:2' }),
    ]);
    TestBed.inject(RealtimeFake).emit('changed', {
      kind: 'notification',
      id: 'demo:1',
    });

    expect(await screen.findByText('For me')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('For Milo')).toBeNull();
  });

  let count = 0;
  /** Something Ada hears right now. */
  const told = (changes: Partial<Notification> = {}): Notification => ({
    ...notificationMother.build(),
    id: `demo:${++count}`,
    status: 'unread',
    recipientId: 'demo:1',
    sentAt: new Date().toISOString(),
    ...changes,
  });

  const section = async (heading: string) => {
    const { parentElement } = await screen.findByRole('heading', {
      name: heading,
    });
    return within(parentElement as HTMLElement);
  };

  async function openPage(notifications: readonly Notification[]) {
    TestBed.configureTestingModule({
      providers: [
        provideInboxFakes(notifications),
        provideRouter([
          { path: 'page', component: NotificationsPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    await RouterTestingHarness.create('/page');
    const repository = TestBed.inject(NotificationRepositoryFake);
    return { statuses: () => repository.all().map(({ status }) => status) };
  }
});
