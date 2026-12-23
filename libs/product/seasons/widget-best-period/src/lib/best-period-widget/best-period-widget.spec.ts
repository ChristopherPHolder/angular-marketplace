import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  SeasonsSeed,
  provideSeasonsFakes,
} from '@marketplace/product/seasons/testing';
import { BestPeriodWidget } from '../best-period-widget/best-period-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'buying-months': [
      'January | 3 | Sales after the holidays',
      'April | 0 | Everybody wants one',
      'July | 1 | Few offers',
      'October | 2 | Prices come down',
    ],
  },
});

describe(BestPeriodWidget, () => {
  it('names the best of them in a sentence', async () => {
    mountBestPeriod();

    expect(await screen.findByText(/^Best time in .*January/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says what matters now', async () => {
    mountBestPeriod();

    expect(
      await screen.findByText('Sales after the holidays', { exact: false }),
    ).toBeInstanceOf(HTMLElement);
    expect(document.querySelectorAll('[aria-current]')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountBestPeriod({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('The price is the same all year');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBestPeriod({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('The price is the same all year');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountBestPeriod({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBestPeriod({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBestPeriod({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SeasonsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideSeasonsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BestPeriodWidget);
    return repository;
  }
});

beforeEach(() =>
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-06-15T12:00:00Z') }),
);
afterEach(() => vi.useRealTimers());
