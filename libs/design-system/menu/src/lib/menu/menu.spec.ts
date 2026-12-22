import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { MenuGroup } from '../menu-group/menu-group';
import { MenuItem } from '../menu-item/menu-item';
import { Menu } from './menu';

describe(Menu, () => {
  it('goes round with the arrow keys', async () => {
    const { getFocused } = await enterMenu();
    expect(getFocused()).toBe('Edit');

    await userEvent.keyboard('{ArrowUp}');
    expect(getFocused()).toBe('Delete');
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');

    expect(getFocused()).toBe('Duplicate');
  });

  it('jumps to an item by its first letters', async () => {
    const { getFocused } = await enterMenu();

    await userEvent.keyboard('d');
    expect(getFocused()).toBe('Duplicate');
    await userEvent.keyboard('el');

    expect(getFocused()).toBe('Delete');
  });

  it('chooses with a press or a key', async () => {
    const { listing } = await enterMenu();

    await userEvent.keyboard('{Enter}');
    await userEvent.click(screen.getByRole('menuitem', { name: 'Delete' }));

    expect(listing.done).toEqual(['edit', 'chosen', 'delete', 'chosen']);
  });

  it('opens a link with the space bar', async () => {
    const { listing } = await enterMenu();
    await userEvent.keyboard('{End}{ArrowUp}{ArrowUp}');

    await userEvent.keyboard(' ');

    expect(listing.done).toEqual(['chosen']);
  });

  it('finds disabled items but does nothing', async () => {
    const { listing, getFocused } = await enterMenu();
    await userEvent.keyboard('{ArrowDown}');
    expect(getFocused()).toBe('Duplicate');

    await userEvent.keyboard('{Enter}');

    expect(listing.done).toEqual([]);
  });

  it('says what is switched on', async () => {
    TestBed.createComponent(ListingMenu);

    expect(
      await screen.findByRole('menuitemcheckbox', {
        name: 'Show to everyone',
        checked: true,
      }),
    ).toBeTruthy();
    expect(screen.getByRole('group', { name: 'Visibility' })).toBeTruthy();
  });
});

async function enterMenu() {
  const { componentInstance: listing } = TestBed.createComponent(ListingMenu);
  await screen.findByRole('menuitem', { name: 'Edit' });
  await userEvent.tab();
  return {
    listing,
    getFocused: () => document.activeElement?.textContent.trim(),
  };
}

@Component({
  imports: [Menu, MenuGroup, MenuItem],
  template: `
    <ds-menu label="Listing" (chosen)="done.push('chosen')">
      <button dsMenuItem icon="edit" (click)="done.push('edit')">Edit</button>
      <button dsMenuItem [disabled]="true" (click)="done.push('duplicate')">
        Duplicate
      </button>
      <a dsMenuItem href="#preview">Preview</a>
      <ds-menu-group label="Visibility">
        <button dsMenuItem [checked]="true">Show to everyone</button>
      </ds-menu-group>
      <button dsMenuItem [danger]="true" (click)="done.push('delete')">
        Delete
      </button>
    </ds-menu>
  `,
})
class ListingMenu {
  readonly done: string[] = [];
}
