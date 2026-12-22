import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { TagInput } from './tag-input';

describe(TagInput, () => {
  it('adds a tag with Enter, a comma or by leaving', async () => {
    const { tags } = mountTagInput();

    await userEvent.type(await findField(), 'red{Enter}blue,green');
    await userEvent.tab();

    expect(tags()).toEqual(['red', 'blue', 'green']);
  });

  it('skips a tag that is already there, however it is written', async () => {
    const { tags } = mountTagInput('Red');

    await userEvent.type(await findField(), ' red {Enter}blue{Enter}');

    expect(tags()).toEqual(['Red', 'blue']);
  });

  it('makes tags of a pasted list', async () => {
    const { tags } = mountTagInput();
    (await findField()).focus();

    await userEvent.paste('red\ndark  blue; green');

    expect(tags()).toEqual(['red', 'dark blue', 'green']);
  });

  it('removes a tag and keeps the focus in the field', async () => {
    const { tags } = mountTagInput('red', 'blue');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove red' }),
    );

    expect(tags()).toEqual(['blue']);
    expect(document.activeElement).toBe(await findField());
  });

  it('takes back the last tag with Backspace, but not while typing', async () => {
    const { tags } = mountTagInput('red', 'blue');

    await userEvent.type(await findField(), 'a{Backspace}');
    expect(tags()).toEqual(['red', 'blue']);

    await userEvent.type(await findField(), '{Backspace}');
    expect(tags()).toEqual(['red']);
  });

  it('takes no more tags than allowed', async () => {
    const { tags } = mountTagInput('red', 'blue');

    await userEvent.type(await findField(), 'green{Enter}gold{Enter}');

    expect(tags()).toEqual(['red', 'blue', 'green']);
  });
});

function mountTagInput(...value: string[]) {
  const tags = signal<readonly string[]>(value);
  TestBed.createComponent(TagInput, {
    bindings: [
      inputBinding('label', () => 'Colors'),
      inputBinding('removeLabel', () => 'Remove'),
      inputBinding('maxLength', () => 3),
      twoWayBinding('value', tags),
    ],
  });
  return { tags };
}

function findField() {
  return screen.findByRole('textbox', { name: 'Colors' });
}
