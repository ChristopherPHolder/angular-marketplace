import { Component, input, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Only } from '@marketplace/core/layout/util';
import { OpenItem, Openable } from './open-item';

const EVERYWHERE: readonly Openable[] = [
  { id: 'story' },
  { id: 'size' },
  { id: 'care' },
];
const MAP_ON_DESKTOP: readonly Openable[] = [
  { id: 'map', only: 'desktop' },
  { id: 'story' },
  { id: 'size' },
];

describe(OpenItem, () => {
  it('opens the first, or the one it is told to', async () => {
    mountItems(EVERYWHERE);
    await expect.poll(getOpen).toEqual(['story']);

    TestBed.resetTestingModule();
    mountItems(EVERYWHERE, { startWith: 'size' });
    await expect.poll(getOpen).toEqual(['size']);
  });

  it('goes on and back, and stops at the ends', async () => {
    mountItems(EVERYWHERE);
    await userEvent.click(await screen.findByRole('button', { name: 'Next' }));
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(getOpen).toEqual(['care']);
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));

    await expect.poll(getOpen).toEqual(['size']);
  });

  it('has something open on every screen before it knows which one it is', async () => {
    mountItems(MAP_ON_DESKTOP);

    await expect
      .poll(getOpen)
      .toEqual(['map core-only-desktop', 'story core-only-phone']);
  });

  it('lets people choose where there is more than one', async () => {
    mountItems(MAP_ON_DESKTOP.slice(0, 2));
    const nav = await screen.findByRole('navigation');
    expect(nav.className).toBe('core-only-desktop');

    TestBed.resetTestingModule();
    mountItems(EVERYWHERE.slice(0, 1));

    await expect.poll(getOpen).toEqual(['story']);
    expect(screen.queryByRole('navigation')).toBeNull();
  });

  it('never opens what a phone does not have', async () => {
    usePhone();
    mountItems(MAP_ON_DESKTOP);
    await expect.poll(getOpen).toEqual(['story']);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    await expect.poll(getOpen).toEqual(['size']);
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));

    await expect.poll(getOpen).toEqual(['story']);
    const back = screen.getByRole('button', { name: 'Back' });
    expect(back.className).toBe('core-only-desktop');
  });

  it.each([
    { dir: 'ltr', open: 'size' },
    { dir: 'rtl', open: 'story' },
  ])('swipes the way people read in $dir', async ({ dir, open }) => {
    document.body.dir = dir;
    onTestFinished(() => document.body.removeAttribute('dir'));
    mountItems(EVERYWHERE);

    await userEvent.click(await screen.findByText('Swipe left'));

    await expect.poll(getOpen).toEqual([open]);
  });
});

function usePhone() {
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  onTestFinished(() => void vi.unstubAllGlobals());
}

function getOpen() {
  return screen
    .queryAllByRole('listitem')
    .map((item) => `${item.textContent} ${item.className}`.trim());
}

function mountItems(
  items: readonly Openable[],
  { startWith }: { startWith?: string } = {},
) {
  TestBed.createComponent(Steps, {
    bindings: [
      inputBinding('items', () => items),
      inputBinding('startWith', () => startWith),
    ],
  });
}

@Component({
  imports: [Only, OpenItem],
  template: `
    <ul #open="coreOpenItem" [coreOpenItem]="items()" [startWith]="startWith()">
      @for (item of items(); track item.id) {
        @let shown = open.shows(item);
        <li [hidden]="!shown" [coreOnly]="shown?.only">{{ item.id }}</li>
      }
    </ul>
    @if (open.several(); as several) {
      <nav [coreOnly]="several.only"></nav>
    }
    @if (open.has(-1); as back) {
      <button [coreOnly]="back.only" (click)="open.move(-1)">Back</button>
    }
    @if (open.has(1)) {
      <button (click)="open.move(1)">Next</button>
    }
    <button (click)="open.swipe('left')">Swipe left</button>
  `,
})
class Steps {
  readonly items = input.required<readonly Openable[]>();
  readonly startWith = input<string>();
}
