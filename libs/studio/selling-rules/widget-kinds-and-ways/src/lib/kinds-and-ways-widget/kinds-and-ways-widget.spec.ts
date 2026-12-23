import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { SellingRules } from '@marketplace/core/configuration/util';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { KindsAndWaysWidget } from './kinds-and-ways-widget';

describe(KindsAndWaysWidget, () => {
  it('shows how each kind can be sold', async () => {
    openWidget({ ways: { auction: {}, offers: { kinds: [] } } });

    await screen.findByRole('row', { name: /^Sneaker/ });
    expect(
      screen
        .getAllByRole('cell')
        .map(({ ariaLabel, textContent }) => ariaLabel ?? textContent),
    ).toEqual(['No', 'Yes']);
  });

  it('finds a kind nobody can sell', async () => {
    openWidget({ ways: { auction: { kinds: ['painting'] } } });

    await screen.findByText(
      'Nobody can sell “Sneaker”: no way is open for it.',
    );
  });

  function openWidget(selling?: SellingRules) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ configuration: { selling } })],
    });
    TestBed.createComponent(KindsAndWaysWidget);
  }
});
