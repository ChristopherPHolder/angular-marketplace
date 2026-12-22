import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RecommendationsSeed,
  provideRecommendationsFakes,
} from '@marketplace/discovery/recommendations/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { BoughtTogetherOptions } from '../bought-together-options';
import { BoughtTogetherSettings } from '../bought-together-settings/bought-together-settings';
import { BoughtTogetherWidget } from '../bought-together-widget/bought-together-widget';

const price = (amount: number) => ({ amount, currency: 'EUR' });
const listings = [
  listingMother.build({
    id: 'demo:1',
    title: 'Road bike',
    price: price(900),
    saleMode: 'fixed-price',
    categoryId: 'demo:5',
  }),
  listingMother.build({
    id: 'demo:2',
    title: 'Helmet',
    price: price(80),
    saleMode: 'fixed-price',
    categoryId: 'demo:5',
  }),
  listingMother.build({
    id: 'demo:3',
    title: 'Lock',
    price: price(20),
    saleMode: 'fixed-price',
    categoryId: 'demo:5',
  }),
];

describe(BoughtTogetherWidget, () => {
  it('adds up only what somebody wants', async () => {
    mountBoughtTogether();

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Helmet' }),
    );

    expect(await screen.findByText('€920')).toBeInstanceOf(HTMLElement);
  });

  it('puts all of it in the bag', async () => {
    mountBoughtTogether();
    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Lock' }),
    );

    await userEvent.click(
      screen.getByRole('button', { name: 'Put 2 in the bag' }),
    );

    await expect
      .poll(() => TestBed.inject(ActionsFake).ran())
      .toEqual([
        { name: 'bag.add', params: { listingId: 'demo:1' } },
        { name: 'bag.add', params: { listingId: 'demo:2' } },
      ]);
  });

  it('disappears when there is nothing to show', async () => {
    mountBoughtTogether({ seed: { listings: listings.slice(0, 1) } });

    const words = await screen.findByText('Nothing goes with this one yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBoughtTogether({
      seed: { listings: listings.slice(0, 1) },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nothing goes with this one yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountBoughtTogether({ context: {} });

    expect(
      await screen.findByText('Open a listing to see what goes with it'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBoughtTogether({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['equation', 'list', 'bundle'])(
    'says what matters as “%s”',
    async (design) => {
      mountBoughtTogether({ design });

      expect((await screen.findAllByText('€1,000')).length).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountBoughtTogether({
    seed = { listings },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RecommendationsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideRecommendationsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideActionsFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BoughtTogetherWidget);
    return repository;
  }

  function mountSettings(options: Partial<BoughtTogetherOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<BoughtTogetherOptions>) => void>();
    TestBed.createComponent(BoughtTogetherSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
