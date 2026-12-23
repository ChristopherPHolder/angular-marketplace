import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PricedChoice } from './priced-choice';

describe(PricedChoice, () => {
  it('chooses one, by its name, price and what it means', async () => {
    const value = signal('slow');
    mountChoice(value);

    await userEvent.click(
      await screen.findByRole('radio', { name: /Fast.*€90.*a day.*At once/s }),
    );

    expect(value()).toBe('fast');
    expect(screen.getByRole('radio', { name: /Slow/ })).toHaveProperty(
      'checked',
      false,
    );
  });

  function mountChoice(value: ReturnType<typeof signal<string>>) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    TestBed.createComponent(PricedChoice, {
      bindings: [
        inputBinding('label', () => 'How fast'),
        inputBinding('per', () => 'a day'),
        inputBinding('options', () => [
          { value: 'slow', label: 'Slow', text: 'Some day', price: 40 },
          { value: 'fast', label: 'Fast', text: 'At once', price: 90 },
        ]),
        twoWayBinding('value', value),
      ],
    });
  }
});
