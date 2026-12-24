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
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  DetailsSeed,
  provideDetailsFakes,
} from '@marketplace/listing/details/testing';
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

  it('disappears when there is nothing to show', async () => {
    mountKeyFacts({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'Nothing more is known about this one yet',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountKeyFacts({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'Nothing more is known about this one yet',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountKeyFacts({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountKeyFacts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['icons', 'table', 'chips'])(
    'says what matters as “%s”',
    async (design) => {
      mountKeyFacts({ design });

      expect((await screen.findAllByText(/^82/)).length).toBeGreaterThan(0);
    },
  );

  function mountKeyFacts({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DetailsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideFieldRegistryFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    useMarket({ market: 'wheels', catalog: { apartment } });
    TestBed.createComponent(KeyFactsWidget);
    return repository;
  }
});
