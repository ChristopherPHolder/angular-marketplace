import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SearchField } from './search-field';

describe(SearchField, () => {
  it('searches for the trimmed text on Enter', async () => {
    const { getField, searchedSpy, text } = mountSearchField();

    await userEvent.type(await getField(), ' bike {Enter}');

    expect(searchedSpy).toHaveBeenCalledExactlyOnceWith('bike');
    expect(text()).toBe(' bike ');
  });

  it('empties the field and keeps the focus there', async () => {
    const { getField, text } = mountSearchField('bike');

    await userEvent.click(await screen.findByRole('button', { name: 'Clear' }));

    const field = await getField();
    await expect.poll(() => field.value).toBe('');
    expect(text()).toBe('');
    expect(document.activeElement).toBe(field);
  });

  it('empties the field on Escape before anything around it reacts', async () => {
    const { getField, text } = mountSearchField('bike');
    const escapeSpy = vi.fn();
    document.body.addEventListener('keydown', escapeSpy, { once: true });

    await userEvent.type(await getField(), '{Escape}');

    expect(text()).toBe('');
    expect(escapeSpy).not.toHaveBeenCalled();
    await userEvent.type(await getField(), '{Escape}');
    expect(escapeSpy).toHaveBeenCalledOnce();
  });

  it('offers nothing to clear while disabled', async () => {
    const { disabled, getField } = mountSearchField('bike');
    await screen.findByRole('button', { name: 'Clear' });

    disabled.set(true);

    await expect.poll(async () => (await getField()).disabled).toBe(true);
    expect(screen.queryByRole('button')).toBeNull();
  });
});

function mountSearchField(initialText = '') {
  const text = signal(initialText);
  const disabled = signal(false);
  const searchedSpy = vi.fn<(text: string) => void>();

  TestBed.createComponent(SearchField, {
    bindings: [
      twoWayBinding('value', text),
      inputBinding('disabled', disabled),
      inputBinding('label', () => 'Search listings'),
      inputBinding('clearLabel', () => 'Clear'),
      outputBinding('searched', searchedSpy),
    ],
  });

  return {
    disabled,
    searchedSpy,
    text,
    getField: () =>
      screen.findByRole<HTMLInputElement>('searchbox', {
        name: 'Search listings',
      }),
  };
}
