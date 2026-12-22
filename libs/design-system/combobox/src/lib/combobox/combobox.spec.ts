import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Combobox, ComboboxOption } from './combobox';

describe(Combobox, () => {
  it('finds an option while typing and chooses it with Enter', async () => {
    const { value, getField, getOptions } = await mountCombobox();

    await userEvent.type(getField(), 'munch');
    await expect.poll(getOptions).toEqual(['München']);
    await userEvent.keyboard('{Enter}');

    expect(value()).toBe('muc');
    await expect.poll(() => getField().value).toBe('München');
    expect(getOptions()).toEqual([]);
  });

  it('chooses with the mouse', async () => {
    const { value, getField } = await mountCombobox();

    await userEvent.click(getField());
    await userEvent.click(await screen.findByRole('option', { name: 'Graz' }));

    expect(value()).toBe('grz');
    expect(document.activeElement).toBe(getField());
  });

  it('skips options that are not possible', async () => {
    const { value, getField, getActive } = await mountCombobox();
    getField().focus();

    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(getActive).toBeUndefined();
    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(getActive).toBe('Graz');
    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(getActive).toBe('München');
    await userEvent.keyboard('{Enter}');

    expect(value()).toBe('muc');
  });

  it('goes back to the choice when nothing new was chosen', async () => {
    const { value, getField } = await mountCombobox();
    value.set('grz');
    await expect.poll(() => getField().value).toBe('Graz');

    await userEvent.type(getField(), 'xyz');
    expect(await screen.findByText('No such city')).toBeDefined();
    await userEvent.tab();

    await expect.poll(() => getField().value).toBe('Graz');
    expect(value()).toBe('grz');
  });

  it('takes the choice back when the field is emptied', async () => {
    const { value, getField } = await mountCombobox();
    value.set('grz');
    await expect.poll(() => getField().value).toBe('Graz');

    await userEvent.clear(getField());
    await userEvent.tab();

    expect(value()).toBe('');
  });

  it('leaves the searching to others when asked', async () => {
    const { remote, searched, getField, getOptions } = await mountCombobox();
    remote.set(true);

    await userEvent.type(getField(), 'w');

    expect(searched).toHaveBeenCalledExactlyOnceWith('w');
    await expect.poll(getOptions).toEqual(['Graz', 'Linz', 'München']);
  });
});

const OPTIONS: readonly ComboboxOption[] = [
  { value: 'grz', label: 'Graz' },
  { value: 'lnz', label: 'Linz', disabled: true },
  { value: 'muc', label: 'München' },
];

async function mountCombobox() {
  const value = signal('');
  const remote = signal(false);
  const searched = vi.fn<(search: string) => void>();

  TestBed.createComponent(Combobox, {
    bindings: [
      twoWayBinding('value', value),
      inputBinding('options', () => OPTIONS),
      inputBinding('emptyLabel', () => 'No such city'),
      inputBinding('label', () => 'City'),
      inputBinding('remote', remote),
      outputBinding('searched', searched),
    ],
  });
  await screen.findByRole('combobox', { name: 'City' });
  const getOptions = () =>
    screen.queryAllByRole('option').map((option) => option.textContent?.trim());

  return {
    value,
    remote,
    searched,
    getOptions,
    getField: () => screen.getByRole<HTMLInputElement>('combobox'),
    getActive: () => {
      const id = screen
        .getByRole('combobox')
        .getAttribute('aria-activedescendant');
      return screen
        .queryAllByRole('option')
        .find((option) => option.id === id)
        ?.textContent?.trim();
    },
  };
}
