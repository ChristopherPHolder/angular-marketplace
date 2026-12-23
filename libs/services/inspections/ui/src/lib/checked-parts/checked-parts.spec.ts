import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { CheckedParts } from './checked-parts';

describe(CheckedParts, () => {
  it('says in words in which shape every part is', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels', language: 'en' })],
    });
    TestBed.createComponent(CheckedParts, {
      bindings: [
        inputBinding('parts', () => [
          { label: 'Engine', grade: 5 },
          { label: 'Brakes', grade: 2 },
        ]),
      ],
    });

    const engine = await screen.findByText('Engine');

    expect(engine.nextElementSibling?.textContent?.trim()).toBe(
      'As good as new',
    );
    expect(
      screen.getByText('Brakes').nextElementSibling?.textContent?.trim(),
    ).toBe('Poor');
  });
});
