import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { NumberPlay } from './number-play';

describe(NumberPlay, () => {
  it('writes each number with its unit', async () => {
    const { read } = mountNumbers();

    await expect.poll(read).toEqual(['€20,000', '48 months']);
  });

  it('says which number somebody changed', async () => {
    const { changed } = mountNumbers();
    const slider = await screen.findByRole('slider', { name: 'Months' });

    fireEvent.input(slider, { target: { value: '60' } });

    expect(changed).toHaveBeenCalledExactlyOnceWith({
      name: 'months',
      value: 60,
    });
  });

  it('follows numbers that come from somewhere else', async () => {
    const { values, read } = mountNumbers();
    await expect.poll(read).toContain('48 months');

    values.set({ price: 9000, months: 12 });

    await expect.poll(read).toEqual(['€9,000', '12 months']);
  });

  function mountNumbers() {
    const values = signal({ price: 20_000, months: 48 });
    const changed = vi.fn<(change: object) => void>();
    TestBed.createComponent(NumberPlay, {
      bindings: [
        inputBinding('fields', () => [
          {
            name: 'price',
            label: 'Price',
            unit: 'money',
            min: 0,
            max: 50_000,
            step: 500,
          },
          {
            name: 'months',
            label: 'Months',
            unit: 'months',
            min: 12,
            max: 84,
            step: 12,
          },
        ]),
        inputBinding('values', values),
        outputBinding('changed', changed),
      ],
    });
    return {
      values,
      changed,
      read: () =>
        [...document.querySelectorAll('output')].map((one) =>
          one.textContent.trim(),
        ),
    };
  }
});
