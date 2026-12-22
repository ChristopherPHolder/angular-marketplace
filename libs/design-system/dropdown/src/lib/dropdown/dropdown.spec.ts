import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MenuItem } from '@marketplace/design-system/menu';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Dropdown } from './dropdown';

describe(Dropdown, () => {
  it('opens at the first item', async () => {
    const { trigger, getFocused } = await mountSorting();
    expect(screen.queryByRole('menu')).toBeNull();

    await userEvent.click(trigger);

    await expect.poll(getFocused).toBe('Newest');
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });

  it('opens at the last item with the up key', async () => {
    const { trigger, getFocused } = await mountSorting();
    trigger.focus();

    await userEvent.keyboard('{ArrowUp}');

    await expect.poll(getFocused).toBe('Cheapest');
  });

  it('closes and gives the focus back once something is chosen', async () => {
    const { trigger, sorting } = await mountSorting();
    await userEvent.click(trigger);

    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Cheapest' }),
    );

    await expect.poll(() => screen.queryByRole('menu')).toBeNull();
    expect(sorting.by()).toBe('price');
    expect(document.activeElement).toBe(trigger);
  });

  it('closes with Escape', async () => {
    const { trigger } = await mountSorting();
    await userEvent.click(trigger);
    await screen.findByRole('menu', { name: 'Sort' });

    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('menu')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('closes when someone presses somewhere else', async () => {
    const { trigger } = await mountSorting();
    await userEvent.click(trigger);
    await screen.findByRole('menu');

    await userEvent.click(screen.getByText('12 results'));

    await expect.poll(() => screen.queryByRole('menu')).toBeNull();
  });
});

async function mountSorting() {
  const { componentInstance: sorting } = TestBed.createComponent(Sorting);
  return {
    sorting,
    trigger: await screen.findByRole('button', { name: 'Sort' }),
    getFocused: () => document.activeElement?.textContent.trim(),
  };
}

@Component({
  imports: [Dropdown, MenuItem],
  template: `
    <p>12 results</p>
    <ds-dropdown label="Sort">
      <button dsMenuItem (click)="by.set('date')">Newest</button>
      <button dsMenuItem (click)="by.set('price')">Cheapest</button>
    </ds-dropdown>
  `,
})
class Sorting {
  readonly by = signal('date');
}
