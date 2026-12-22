import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { TaxesFigures } from '../taxes-figures/taxes-figures';

describe(TaxesFigures, () => {
  it('sets the sum apart from what it adds up', async () => {
    TestBed.createComponent(TaxesFigures, {
      bindings: [
        inputBinding('figures', () => [
          { label: 'Price', value: '€10' },
          { label: 'Together', value: '€12' },
        ]),
        inputBinding('hasSum', () => true),
      ],
    });

    expect((await screen.findByText('Together')).parentElement?.className).toBe(
      'sum',
    );
    expect(screen.getByText('Price').parentElement?.className).toBe('');
  });
});
