import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { notificationMother } from '@marketplace/entities/notification/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { NotificationCard } from './notification-card/notification-card';
import { NotificationHeader } from './notification-header/notification-header';
import { NotificationHoverCard } from './notification-hover-card/notification-hover-card';
import { NotificationLabel } from './notification-label/notification-label';
import { NotificationPicker } from './notification-picker/notification-picker';
import { NotificationRow } from './notification-row/notification-row';
import { NotificationSkeleton } from './notification-skeleton/notification-skeleton';
import { NotificationSummary } from './notification-summary/notification-summary';
import { NotificationTile } from './notification-tile/notification-tile';

import { provideRouter } from '@angular/router';

describe('the views of a notification', () => {
  it('shows a card with a link to it', async () => {
    mount(NotificationCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('New').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', NotificationRow],
    ['tile', NotificationTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(NotificationHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(NotificationLabel);

    expect(await screen.findByText('New')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(NotificationSummary);

    expect((await screen.findAllByText('Sent')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(NotificationHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const notifications = [
      notificationMother.build({
        id: 'demo:1',
        title: 'Comet',
        status: 'unread',
      }),
      notificationMother.build({
        id: 'demo:2',
        title: 'Zephyr',
        status: 'unread',
      }),
    ];
    TestBed.createComponent(NotificationPicker, {
      bindings: [
        inputBinding('notifications', () => notifications),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(NotificationSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading notifications');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const notification = notificationMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'unread' },

    sentAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('notification', () => notification),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
