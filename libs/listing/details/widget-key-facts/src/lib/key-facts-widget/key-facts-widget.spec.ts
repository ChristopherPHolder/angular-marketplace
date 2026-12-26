import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  apartment,
  createApartmentValues,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideDetailsFakes } from '@marketplace/listing/details/testing';
import { KeyFactsWidget } from '../key-facts-widget/key-facts-widget';

const listing = listingMother.build({
  id: 'demo:1',
  type: 'apartment',
  attributes: createApartmentValues(),
});

describe(KeyFactsWidget, () => {
  it('leaves out what the market doesn’t show on its cards', async () => {
    mountKeyFacts({ design: 'table' });

    await screen.findByText('Floor area');
    expect(screen.queryByText('Heating')).toBeNull();
  });

  it('stops where the market said', async () => {
    mountKeyFacts({ design: 'table', options: { count: 2 } });

    expect(await screen.findAllByRole('term')).toHaveLength(2);
  });

  it('shows the facts a market asks for in chips, some with their label', async () => {
    mountKeyFacts({
      design: 'chips',
      options: { attributes: ['heating', 'rooms'], labelled: ['rooms'] },
    });

    const chips = await screen.findAllByRole('listitem');

    expect(chips).toHaveLength(2);
    expect(chips[0].textContent).toContain('Heating');
    expect(chips[0].querySelector('.unseen')).not.toBeNull();
    expect(chips[1].querySelector('.unseen')).toBeNull();
  });

  it.each(['icons', 'table', 'chips'])(
    'says what matters as “%s”',
    async (design) => {
      mountKeyFacts({ design });

      expect((await screen.findAllByText(/^82/)).length).toBeGreaterThan(0);
    },
  );

  function mountKeyFacts(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
        provideFieldRegistryFake(),
      ],
    });
    useMarket({ market: 'wheels', catalog: { apartment } });
    TestBed.createComponent(KeyFactsWidget);
  }
});
