import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ColorPicker } from './color-picker';

describe(ColorPicker, () => {
  it('picks a given color', async () => {
    const { value } = await mountColorPicker();

    await userEvent.click(screen.getByRole('radio', { name: 'Sky' }));

    expect(value()).toBe('#00aaff');
  });

  it('marks the given color that a typed code stands for', async () => {
    const { value, getCode, getChosen } = await mountColorPicker();

    await userEvent.type(getCode(), '0AF');
    await userEvent.tab();

    expect(value()).toBe('#00aaff');
    await expect.poll(getChosen).toEqual(['Sky']);
  });

  it('keeps the last color when a code makes no sense', async () => {
    const { value, getCode } = await mountColorPicker();
    value.set('#112233');
    await expect.poll(() => getCode().value).toBe('#112233');

    await userEvent.clear(getCode());
    await userEvent.type(getCode(), 'bluish');
    await userEvent.tab();

    await expect.poll(() => getCode().ariaInvalid).toBe('true');
    expect(value()).toBe('#112233');
  });

  it('takes any color from the picker of the browser', async () => {
    const { value, getChosen } = await mountColorPicker();

    fireEvent.input(screen.getByLabelText('Other color'), {
      target: { value: '#123456' },
    });

    expect(value()).toBe('#123456');
    await expect.poll(getChosen).toEqual([]);
  });
});

async function mountColorPicker() {
  const value = signal('');

  TestBed.createComponent(ColorPicker, {
    bindings: [
      twoWayBinding('value', value),
      inputBinding('swatches', () => [
        { color: '#0af', label: 'Sky' },
        { color: '#ffffff', label: 'White' },
      ]),
      inputBinding('customLabel', () => 'Other color'),
      inputBinding('codeLabel', () => 'Code'),
    ],
  });
  await screen.findByRole('radio', { name: 'Sky' });

  return {
    value,
    getCode: () => screen.getByRole<HTMLInputElement>('textbox'),
    getChosen: () =>
      screen
        .queryAllByRole('radio', { checked: true })
        .map((radio) => radio.ariaLabel),
  };
}
