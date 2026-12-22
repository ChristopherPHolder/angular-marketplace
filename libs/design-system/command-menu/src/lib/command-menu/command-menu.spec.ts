import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CommandMenu, MenuCommand } from './command-menu';

describe(CommandMenu, () => {
  it('opens and closes with Ctrl and K', async () => {
    const { open } = await mountCommandMenu();

    await userEvent.keyboard('{Control>}k{/Control}');
    expect(await screen.findByRole('dialog', { name: 'Go to' })).toBeDefined();

    await userEvent.keyboard('{Control>}k{/Control}');
    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(open()).toBe(false);
  });

  it('keeps commands of a group together', async () => {
    const { openMenu, getCommands } = await mountCommandMenu();

    await openMenu();

    expect(getCommands()).toEqual(['Orders', 'Payouts', 'Sign out']);
  });

  it('finds a command by another word and runs it with Enter', async () => {
    const { openMenu, chosen, getCommands } = await mountCommandMenu();
    await openMenu();

    await userEvent.type(screen.getByRole('combobox'), 'money');
    await expect.poll(getCommands).toEqual(['Payouts']);
    await userEvent.keyboard('{Enter}');

    expect(chosen).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ id: 'payouts' }),
    );
    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
  });

  it('goes round with the arrow keys', async () => {
    const { openMenu, chosen } = await mountCommandMenu();
    await openMenu();
    screen.getByRole('combobox').focus();

    await userEvent.keyboard('{ArrowUp}{Enter}');

    expect(chosen).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ id: 'sign-out' }),
    );
  });

  it('says when nothing matches', async () => {
    const { openMenu, chosen } = await mountCommandMenu();
    await openMenu();

    await userEvent.type(screen.getByRole('combobox'), 'xyz{Enter}');

    await expect
      .poll(() => screen.getByRole('status').textContent?.trim())
      .toBe('Nothing found');
    expect(chosen).not.toHaveBeenCalled();
  });
});

const COMMANDS: readonly MenuCommand[] = [
  { id: 'orders', label: 'Orders', group: 'Pages' },
  { id: 'sign-out', label: 'Sign out' },
  { id: 'payouts', label: 'Payouts', group: 'Pages', keywords: 'money' },
];

async function mountCommandMenu() {
  const open = signal(false);
  const chosen = vi.fn<(command: MenuCommand) => void>();

  TestBed.createComponent(CommandMenu, {
    bindings: [
      twoWayBinding('open', open),
      inputBinding('commands', () => COMMANDS),
      inputBinding('label', () => 'Go to'),
      inputBinding('closeLabel', () => 'Close'),
      inputBinding('emptyLabel', () => 'Nothing found'),
      outputBinding('chosen', chosen),
    ],
  });
  await expect.poll(() => document.querySelector('dialog')).not.toBeNull();

  return {
    open,
    chosen,
    openMenu: async () => {
      open.set(true);
      await screen.findByRole('dialog');
    },
    getCommands: () =>
      screen
        .queryAllByRole('option')
        .map((option) => option.textContent?.trim()),
  };
}
