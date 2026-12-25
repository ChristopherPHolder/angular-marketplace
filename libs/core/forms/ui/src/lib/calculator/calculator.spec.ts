import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { Calculator } from './calculator';

describe(Calculator, () => {
  it('says what the numbers come to, the most important first', async () => {
    mountCalculator();

    await expect.poll(read).toEqual({ first: '€200', rest: ['€20'] });
    expect(screen.getByText('Without delivery')).toBeInstanceOf(HTMLElement);
  });

  it('works it out again when somebody changes a number', async () => {
    mountCalculator();
    const slider = await screen.findByRole('slider', { name: 'How many' });

    fireEvent.input(slider, { target: { value: '5' } });

    await expect.poll(read).toEqual({ first: '€500', rest: ['€50'] });
  });

  function mountCalculator() {
    TestBed.createComponent(Calculator, {
      bindings: [
        inputBinding('fields', () => [
          {
            name: 'count',
            label: 'How many',
            unit: '',
            min: 1,
            max: 10,
            step: 1,
          },
        ]),
        inputBinding('start', () => ({ title: 'What it costs', count: 2 })),
        inputBinding('workOut', () => ({ count }: { count: number }) => ({
          total: count * 100,
          tax: count * 10,
        })),
        inputBinding('outcomes', () => [
          { name: 'total', label: 'Total', unit: 'money' },
          { name: 'tax', label: 'Tax in it', unit: 'money' },
        ]),
        inputBinding('hint', () => 'Without delivery'),
      ],
    });
  }

  const read = () => ({
    first: document.querySelector('strong')?.textContent?.trim(),
    rest: [...document.querySelectorAll('dd')].map((one) =>
      one.textContent?.trim(),
    ),
  });
});
