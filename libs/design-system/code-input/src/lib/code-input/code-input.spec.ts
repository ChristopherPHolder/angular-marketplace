import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CodeInput } from './code-input';

describe(CodeInput, () => {
  it('takes only digits and says when it has them all', async () => {
    const { value, completed, getField } = await mountCodeInput();

    await userEvent.type(getField(), '1a2 34');

    expect(value()).toBe('1234');
    expect(completed).toHaveBeenCalledExactlyOnceWith('1234');
  });

  it('takes a pasted code with a dash in it', async () => {
    const { value, getField } = await mountCodeInput();
    getField().focus();

    await userEvent.paste('12-34-56');

    expect(value()).toBe('1234');
    expect(getField().value).toBe('1234');
  });

  it('shows one character per box', async () => {
    const { value, getBoxes } = await mountCodeInput();

    value.set('12');

    await expect.poll(getBoxes).toEqual(['1', '2', '', '']);
  });

  it('writes letters big', async () => {
    const { value, characters, getField } = await mountCodeInput();
    characters.set('letters');
    await expect.poll(() => getField().inputMode).toBe('text');

    await userEvent.type(getField(), 'k7-q');

    expect(value()).toBe('K7Q');
  });
});

async function mountCodeInput() {
  const value = signal('');
  const characters = signal<'digits' | 'letters'>('digits');
  const completed = vi.fn<(code: string) => void>();

  TestBed.createComponent(CodeInput, {
    bindings: [
      twoWayBinding('value', value),
      inputBinding('length', () => 4),
      inputBinding('characters', characters),
      inputBinding('label', () => 'Code'),
      outputBinding('completed', completed),
    ],
  });
  await screen.findByRole('textbox', { name: 'Code' });

  return {
    value,
    characters,
    completed,
    getField: () => screen.getByRole<HTMLInputElement>('textbox'),
    getBoxes: () =>
      [...document.querySelectorAll('[aria-hidden] > span')].map(
        (box) => box.textContent,
      ),
  };
}
