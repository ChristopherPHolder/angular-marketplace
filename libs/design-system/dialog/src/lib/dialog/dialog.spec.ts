import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Dialog } from './dialog';

describe(Dialog, () => {
  it('is out of sight until it opens', async () => {
    TestBed.createComponent(DeleteListing);
    const trigger = await screen.findByRole('button', { name: 'Delete' });
    expect(screen.queryByRole('dialog')).toBeNull();

    await userEvent.click(trigger);

    expect(
      await screen.findByRole('dialog', { name: 'Delete this listing?' }),
    ).toBeTruthy();
  });

  it('gives the focus back after Escape', async () => {
    const { trigger } = await openDialog();

    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('closes with its button', async () => {
    const { page } = await openDialog();

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(page.open()).toBe(false);
  });

  it('closes on a press next to it, not inside', async () => {
    const { dialog } = await openDialog();

    await userEvent.click(screen.getByText('It has 3 offers.'));
    expect(screen.queryByRole('dialog')).toBeTruthy();
    await userEvent.click(dialog);

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
  });

  it('leaves Escape to an open menu inside', async () => {
    const { page } = await openDialog();
    const field = screen.getByRole('textbox', { name: 'Reason' });
    field.addEventListener('keydown', (event) => event.preventDefault());

    await userEvent.type(field, '{Escape}');

    expect(page.open()).toBe(true);
  });

  it('insists on an answer when it has to', async () => {
    const { page, dialog } = await openDialog();
    page.dismissible.set(false);
    await expect
      .poll(() => screen.queryByRole('button', { name: 'Close' }))
      .toBeNull();

    await userEvent.click(dialog);
    await userEvent.keyboard('{Escape}');

    expect(page.open()).toBe(true);
  });
});

async function openDialog() {
  const { componentInstance: page } = TestBed.createComponent(DeleteListing);
  const trigger = await screen.findByRole('button', { name: 'Delete' });
  await userEvent.click(trigger);
  return { page, trigger, dialog: await screen.findByRole('dialog') };
}

@Component({
  imports: [Dialog],
  template: `
    <button (click)="open.set(true)">Delete</button>
    <ds-dialog
      heading="Delete this listing?"
      closeLabel="Close"
      [dismissible]="dismissible()"
      [(open)]="open"
    >
      <p>It has 3 offers.</p>
      <input aria-label="Reason" />
      <button slot="actions">Yes, delete it</button>
    </ds-dialog>
  `,
})
class DeleteListing {
  readonly open = signal(false);
  readonly dismissible = signal(true);
}
