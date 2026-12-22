import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ChipGroup } from '../chip-group/chip-group';
import { Chip } from './chip';

describe(Chip, () => {
  it('turns on and off', async () => {
    const { red, getRed } = await mountChips();

    await userEvent.click(getRed());
    await expect.poll(() => getRed().ariaPressed).toBe('true');
    expect(red()).toBe(true);

    await userEvent.click(getRed());
    expect(red()).toBe(false);
  });

  it('asks to be removed', async () => {
    const { removed } = await mountChips();

    await userEvent.click(screen.getByRole('button', { name: 'Remove Large' }));

    expect(removed).toHaveBeenCalledOnce();
  });

  it('is removed with the Delete key too', async () => {
    const { removed } = await mountChips();
    screen.getByRole('button', { name: 'Remove Large' }).focus();

    await userEvent.keyboard('{Delete}');

    expect(removed).toHaveBeenCalledOnce();
  });

  it('only shows a chip that has nothing to do', async () => {
    await mountChips();

    const group = within(screen.getByRole('group', { name: 'Filters' }));

    expect(group.getByText('Large')).toBeDefined();
    expect(group.queryByRole('button', { name: 'Large' })).toBeNull();
  });
});

async function mountChips() {
  const red = signal(false);
  const removed = vi.fn<() => void>();

  @Component({
    imports: [Chip, ChipGroup],
    template: `<ds-chip-group label="Filters">
      <ds-chip selectable [(selected)]="red">Red</ds-chip>
      <ds-chip removeLabel="Remove Large" (removed)="removed()">Large</ds-chip>
    </ds-chip-group>`,
  })
  class Host {
    protected readonly red = red;
    protected readonly removed = removed;
  }

  TestBed.createComponent(Host);
  await screen.findByRole('group', { name: 'Filters' });
  await screen.findByRole('button', { name: 'Remove Large' });

  return {
    red,
    removed,
    getRed: () => screen.getByRole('button', { name: 'Red' }),
  };
}
