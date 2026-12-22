import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { NotificationDot } from './notification-dot';

describe(NotificationDot, () => {
  it('shows the number and says what it means', async () => {
    mountBell(3);

    expect(await screen.findByText('3')).toBeTruthy();
    expect(await screen.findByText('Unread messages')).toBeTruthy();
  });

  it('shortens a large number', async () => {
    mountBell(120);

    expect(await screen.findByText('99+')).toBeTruthy();
  });

  it('goes away when there is nothing left', async () => {
    const { count } = mountBell(1);
    await screen.findByText('Unread messages');

    count.set(0);

    await expect.poll(() => screen.queryByText('Unread messages')).toBeNull();
    expect(screen.getByRole('button', { name: 'Messages' })).toBeTruthy();
  });

  it('says what a plain dot means', async () => {
    const { count } = mountBell(3);
    await screen.findByText('3');

    count.set(undefined);

    await expect.poll(() => screen.queryByText('3')).toBeNull();
    expect(screen.getByText('Unread messages')).toBeTruthy();
  });
});

function mountBell(initialCount: number) {
  const { componentInstance } = TestBed.createComponent(Bell);
  componentInstance.count.set(initialCount);

  return { count: componentInstance.count };
}

@Component({
  imports: [NotificationDot],
  template: `
    <ds-notification-dot label="Unread messages" [count]="count()">
      <button>Messages</button>
    </ds-notification-dot>
  `,
})
class Bell {
  readonly count = signal<number | undefined>(undefined);
}
