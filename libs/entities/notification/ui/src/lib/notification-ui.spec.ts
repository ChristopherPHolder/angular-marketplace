import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { notificationMother } from '@marketplace/entities/notification/testing';
import { screen } from '@testing-library/dom';
import { NotificationCard } from './notification-card/notification-card';
import { NotificationLabel } from './notification-label/notification-label';
import { NotificationSkeleton } from './notification-skeleton/notification-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a notification', () => {
  it('shows a card with a link to it', async () => {
    mount(NotificationCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('New').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(NotificationLabel);

    expect(await screen.findByText('New')).toBeTruthy();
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
