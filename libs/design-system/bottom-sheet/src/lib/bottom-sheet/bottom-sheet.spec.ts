import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BottomSheet } from './bottom-sheet';

describe(BottomSheet, () => {
  it('opens under its heading', async () => {
    const { openSheet } = await mountBottomSheet();

    await openSheet();

    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeDefined();
  });

  it('closes with the button and gives focus back', async () => {
    const { openSheet, getSheet } = await mountBottomSheet();
    await openSheet();

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));

    await expect.poll(getSheet).toBeNull();
    expect(document.activeElement?.textContent).toBe('Show filters');
  });

  it('closes when it is pulled down', async () => {
    const { openSheet, pullDown, getSheet } = await mountBottomSheet();
    await openSheet();

    await pullDown();

    await expect.poll(getSheet).toBeNull();
  });

  it('stays until a choice is made', async () => {
    const { dismissible, openSheet, pullDown, getSheet } =
      await mountBottomSheet();
    dismissible.set(false);
    await openSheet();

    await pullDown();
    await userEvent.keyboard('{Escape}');
    expect(getSheet()).not.toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Apply' }));

    await expect.poll(getSheet).toBeNull();
  });
});

async function mountBottomSheet() {
  const dismissible = signal(true);

  @Component({
    imports: [BottomSheet],
    template: `
      <button (click)="open.set(true)">Show filters</button>
      <ds-bottom-sheet
        heading="Filters"
        closeLabel="Close"
        [dismissible]="dismissible()"
        [(open)]="open"
      >
        Size and color
        <button slot="actions" (click)="open.set(false)">Apply</button>
      </ds-bottom-sheet>
    `,
  })
  class Host {
    protected readonly open = signal(false);
    protected readonly dismissible = dismissible;
  }

  TestBed.createComponent(Host);
  const getSheet = () => screen.queryByRole('dialog');

  return {
    dismissible,
    getSheet,
    openSheet: async () => {
      await userEvent.click(
        await screen.findByRole('button', { name: 'Show filters' }),
      );
      await screen.findByRole('dialog', { name: 'Filters' });
    },
    /* Without layout the sheet has no height, so any distance is far enough. */
    pullDown: () =>
      userEvent.pointer([
        {
          keys: '[TouchA>]',
          target: screen.getByRole('heading', { name: 'Filters' }),
          coords: { clientY: 100 },
        },
        { pointerName: 'TouchA', coords: { clientY: 400 } },
        { keys: '[/TouchA]', coords: { clientY: 400 } },
      ]),
  };
}
