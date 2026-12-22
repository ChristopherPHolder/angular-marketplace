import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PageHeading } from './page-heading';

describe(PageHeading, () => {
  it('speaks the language of the market', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({
          market: 'wheels',
          texts: { 'All orders': 'Alle Bestellungen' },
        }),
      ],
    });

    TestBed.createComponent(PageHeading, {
      bindings: [inputBinding('heading', () => 'All orders')],
    });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Alle Bestellungen',
      }),
    ).toBeInstanceOf(HTMLElement);
  });
});
