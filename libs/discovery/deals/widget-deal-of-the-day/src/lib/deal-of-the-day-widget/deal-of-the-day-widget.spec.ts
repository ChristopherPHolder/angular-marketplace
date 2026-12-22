import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  DealsSeed,
  provideDealsFakes,
} from '@marketplace/discovery/deals/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { DealOfTheDayOptions } from '../deal-of-the-day-options';
import { DealOfTheDaySettings } from '../deal-of-the-day-settings/deal-of-the-day-settings';
import { DealOfTheDayWidget } from '../deal-of-the-day-widget/deal-of-the-day-widget';

const listings = [
  listingMother.build({
    id: 'demo:1',
    title: 'Desk lamp',
    price: { amount: 90, currency: 'EUR' },
    previousPrice: { amount: 100, currency: 'EUR' },
  }),
  listingMother.build({
    id: 'demo:2',
    title: 'Oak table',
    price: { amount: 300, currency: 'EUR' },
    previousPrice: { amount: 400, currency: 'EUR' },
  }),
];

describe(DealOfTheDayWidget, () => {
  it('picks the one that got cheapest, and says by how much', async () => {
    mountDealOfTheDay();

    expect(await screen.findByText('25% off')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Desk lamp')).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountDealOfTheDay({
      seed: { listings: listingMother.list(2, { previousPrice: undefined }) },
    });

    const words = await screen.findByText(
      'There is no deal today. Come back tomorrow',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDealOfTheDay({
      seed: { listings: listingMother.list(2, { previousPrice: undefined }) },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There is no deal today. Come back tomorrow',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDealOfTheDay({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['hero', 'tile', 'strip'])(
    'says what matters as “%s”',
    async (design) => {
      mountDealOfTheDay({ design });

      expect((await screen.findAllByText('Oak table')).length).toBeGreaterThan(
        0,
      );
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

  function mountDealOfTheDay({
    seed = { listings },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DealsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDealsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DealOfTheDayWidget);
    return repository;
  }

  function mountSettings(options: Partial<DealOfTheDayOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<DealOfTheDayOptions>) => void>();
    TestBed.createComponent(DealOfTheDaySettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
