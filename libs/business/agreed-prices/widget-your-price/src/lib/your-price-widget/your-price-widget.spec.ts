import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  AgreedPricesSeed,
  provideAgreedPricesFakes,
} from '@marketplace/business/agreed-prices/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { YourPriceWidget } from '../your-price-widget/your-price-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'agreed-prices': [
      '1 | 49 | 2026-12-31',
      '10 | 44 | 2026-12-31',
      '50 | 39 | 2026-12-31',
    ],
  },
});

describe(YourPriceWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountYourPrice();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountYourPrice({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There is no agreed price for this');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountYourPrice({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('There is no agreed price for this');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountYourPrice({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountYourPrice({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountYourPrice({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AgreedPricesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideAgreedPricesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(YourPriceWidget);
    return repository;
  }
});
