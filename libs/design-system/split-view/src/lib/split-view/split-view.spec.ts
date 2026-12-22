import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SplitView } from './split-view';

/** jsdom ignores container queries, so there is only room for one side. */
describe(SplitView, () => {
  it('shows the picked item in place of the list and moves the focus there', async () => {
    const { getMessage, openKim } = mountMessages();

    await openKim();

    const message = await screen.findByRole('region', { name: 'Message' });
    await expect.poll(() => document.activeElement).toBe(message);
    expect(getMessage()).toBe('Is the kayak still there?');
    expect(screen.queryByRole('region', { name: 'Messages' })).toBeNull();
  });

  it('goes back to the message it came from', async () => {
    const { isOpen, openKim } = mountMessages();
    await openKim();

    await userEvent.click(
      await screen.findByRole('button', { name: 'All messages' }),
    );

    expect(isOpen()).toBe(false);
    const kim = await screen.findByRole('button', { name: 'Kim' });
    await expect.poll(() => document.activeElement).toBe(kim);
  });

  it('starts with an open item without taking the focus', async () => {
    const { isOpen } = mountMessages();
    isOpen.set(true);

    await screen.findByRole('region', { name: 'Message' });

    expect(document.activeElement).toBe(document.body);
  });
});

function mountMessages() {
  const { componentInstance } = TestBed.createComponent(Messages);

  return {
    isOpen: componentInstance.isOpen,
    getMessage: () => screen.getByTestId('message').textContent,
    openKim: async () =>
      userEvent.click(await screen.findByRole('button', { name: 'Kim' })),
  };
}

@Component({
  imports: [SplitView],
  template: `
    <ds-split-view
      listLabel="Messages"
      detailLabel="Message"
      backLabel="All messages"
      [(detailOpen)]="isOpen"
    >
      <div slot="list">
        <button>Robin</button>
        <button (click)="isOpen.set(true)">Kim</button>
      </div>
      <p data-testid="message">Is the kayak still there?</p>
      <p slot="empty">Pick a message</p>
    </ds-split-view>
  `,
})
class Messages {
  readonly isOpen = signal(false);
}
