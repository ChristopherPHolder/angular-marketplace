import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Drawer } from './drawer';

describe(Drawer, () => {
  it('opens with its heading as name', async () => {
    TestBed.createComponent(Results);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Filter' }),
    );

    expect(await screen.findByRole('dialog', { name: 'Filters' })).toBeTruthy();
  });

  it('gives the focus back when it closes', async () => {
    const { trigger } = await openFilters();

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('can be closed by the page', async () => {
    await openFilters();

    await userEvent.click(screen.getByRole('button', { name: 'Show 12' }));

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
  });

  it('puts the actions after the content', async () => {
    await openFilters();

    const content = screen.getByRole('checkbox', { name: 'Used' });
    const action = screen.getByRole('button', { name: 'Show 12' });

    expect(content.compareDocumentPosition(action)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });
});

async function openFilters() {
  TestBed.createComponent(Results);
  const trigger = await screen.findByRole('button', { name: 'Filter' });
  await userEvent.click(trigger);
  await screen.findByRole('dialog');
  return { trigger };
}

@Component({
  imports: [Drawer],
  template: `
    <button (click)="open.set(true)">Filter</button>
    <ds-drawer heading="Filters" closeLabel="Close" [(open)]="open">
      <button slot="actions" (click)="open.set(false)">Show 12</button>
      <input type="checkbox" aria-label="Used" />
    </ds-drawer>
  `,
})
class Results {
  readonly open = signal(false);
}
