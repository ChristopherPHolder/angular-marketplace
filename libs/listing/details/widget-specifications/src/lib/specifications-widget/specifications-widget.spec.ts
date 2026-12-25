import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  apartment,
  createApartmentValues,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideDetailsFakes } from '@marketplace/listing/details/testing';
import { SpecificationsWidget } from '../specifications-widget/specifications-widget';

const listing = listingMother.build({
  id: 'demo:1',
  type: 'apartment',
  attributes: createApartmentValues(),
});

describe(SpecificationsWidget, () => {
  it('opens one group after the other', async () => {
    mountSpecifications({ design: 'accordion' });
    const energy = await screen.findByText('Energy');
    expect(energy.closest('details')?.open).toBe(false);

    await userEvent.click(energy);

    await expect.poll(() => energy.closest('details')?.open).toBe(true);
  });

  it('has a line for everything the seller filled in', async () => {
    mountSpecifications({ design: 'table' });

    await screen.findByText('Floor area');
    expect(screen.getByText('Heating')).toBeInstanceOf(HTMLElement);
  });

  it.each(['table', 'accordion'])(
    'says what matters as “%s”',
    async (design) => {
      mountSpecifications({ design });

      expect((await screen.findAllByText('Floor area')).length).toBeGreaterThan(
        0,
      );
    },
  );

  function mountSpecifications(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
        provideFieldRegistryFake(),
      ],
    });
    useMarket({ market: 'wheels', catalog: { apartment } });
    TestBed.createComponent(SpecificationsWidget);
  }
});
