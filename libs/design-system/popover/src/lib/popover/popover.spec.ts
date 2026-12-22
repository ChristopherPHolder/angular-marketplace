import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PopoverTrigger } from '../popover-trigger/popover-trigger';
import { Popover } from './popover';

describe(Popover, () => {
  it('opens from its button and takes the focus along', async () => {
    const { open } = mountSharePopover();

    const panel = await open();

    await expect.poll(() => document.activeElement).toBe(panel);
    expect(screen.getByRole('button', { name: 'Share' }).ariaExpanded).toBe(
      'true',
    );
  });

  it('closes on Escape and gives the focus back', async () => {
    const { getPanel, open } = mountSharePopover();
    const panel = await open();
    await expect.poll(() => document.activeElement).toBe(panel);

    await userEvent.keyboard('{Escape}');

    await expect.poll(getPanel).toBeNull();
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Share' }),
    );
  });

  it('stays open for clicks inside and closes for clicks outside', async () => {
    const { copySpy, getPanel, open } = mountSharePopover();
    await open();

    await userEvent.click(screen.getByRole('button', { name: 'Copy link' }));
    expect(copySpy).toHaveBeenCalledOnce();
    expect(getPanel()).not.toBeNull();
    await userEvent.click(screen.getByText('The rest of the page'));

    await expect.poll(getPanel).toBeNull();
  });

  it('closes when the focus moves on to the page', async () => {
    const { getPanel, open } = mountSharePopover();
    const panel = await open();
    await expect.poll(() => document.activeElement).toBe(panel);

    await userEvent.tab();
    expect(getPanel()).not.toBeNull();
    await userEvent.tab();

    await expect.poll(getPanel).toBeNull();
  });

  it('opens from outside', async () => {
    const { isOpen } = mountSharePopover();
    await screen.findByRole('button', { name: 'Share' });

    isOpen.set(true);

    expect(await screen.findByRole('dialog', { name: 'Share' })).toBeTruthy();
  });
});

function mountSharePopover() {
  const { componentInstance } = TestBed.createComponent(ShareHost);
  const getPanel = () => screen.queryByRole('dialog', { name: 'Share' });

  return {
    getPanel,
    copySpy: componentInstance.copySpy,
    isOpen: componentInstance.isOpen,
    open: async () => {
      await userEvent.click(
        await screen.findByRole('button', { name: 'Share' }),
      );
      return screen.findByRole('dialog', { name: 'Share' });
    },
  };
}

@Component({
  imports: [Popover, PopoverTrigger],
  template: `
    <ds-popover label="Share" [(open)]="isOpen">
      <button dsPopoverTrigger>Share</button>
      <button (click)="copySpy()">Copy link</button>
    </ds-popover>
    <p>The rest of the page</p>
    <a href="#more">More</a>
  `,
})
class ShareHost {
  readonly isOpen = signal(false);
  readonly copySpy = vi.fn();
}
