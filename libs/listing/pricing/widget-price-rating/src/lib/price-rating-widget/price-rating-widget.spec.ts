import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  PricingSeed,
  providePricingFakes,
} from '@marketplace/listing/pricing/testing';
import { PriceRatingOptions } from '../price-rating-options';
import { PriceRatingSettings } from '../price-rating-settings/price-rating-settings';
import { PriceRatingWidget } from '../price-rating-widget/price-rating-widget';

const listing = listingMother.build({
  id: 'demo:1',
  price: { amount: 900, currency: 'EUR' },
  attributes: { 'market-price': 1000 },
});

describe(PriceRatingWidget, () => {
  it('marks where this one stands', async () => {
    mountPriceRating();
    const here = await screen.findByText('Good price', { selector: 'li' });

    expect(here.getAttribute('aria-current')).toBe('true');
  });

  it('disappears when there is nothing to show', async () => {
    mountPriceRating({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'There are too few others to compare the price with',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPriceRating({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There are too few others to compare the price with',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountPriceRating({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPriceRating({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['full', 'compact', 'steps', 'dial', 'badge'])(
    'says what matters as “%s”',
    async (design) => {
      mountPriceRating({ design });

      expect((await screen.findAllByText(/Good price/)).length).toBeGreaterThan(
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

  function mountPriceRating({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PricingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePricingFakes(seed),
        provideRouter([]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PriceRatingWidget);
    return repository;
  }

  function mountSettings(options: Partial<PriceRatingOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<PriceRatingOptions>) => void>();
    TestBed.createComponent(PriceRatingSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
