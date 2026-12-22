import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { VoiceSearchFigures } from '../voice-search-figures/voice-search-figures';

describe(VoiceSearchFigures, () => {
  it('sets the sum apart from what it adds up', async () => {
    TestBed.createComponent(VoiceSearchFigures, {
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
