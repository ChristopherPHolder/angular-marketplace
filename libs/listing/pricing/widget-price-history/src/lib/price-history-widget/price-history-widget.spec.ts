import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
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
import { PriceHistoryOptions } from '../price-history-options';
import { PriceHistorySettings } from '../price-history-settings/price-history-settings';
import { PriceHistoryWidget } from '../price-history-widget/price-history-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'price-history': [
      'January | 2490',
      'February | 2490',
      'March | 2350',
      'April | 2290',
      'May | 2290',
      'June | 2190',
    ],
  },
});

describe(PriceHistoryWidget, () => {
  it('says which was the highest', async () => {
    mountPriceHistory();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('February');
  });

  it('has every number in its table', async () => {
    mountPriceHistory();
    const table = within(await screen.findByRole('table', { name: 'Price' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(7);
  });

  it('disappears when there is nothing to show', async () => {
    mountPriceHistory({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'The price hasn’t changed since it is here',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPriceHistory({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'The price hasn’t changed since it is here',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountPriceHistory({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPriceHistory({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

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

  function mountPriceHistory({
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
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PriceHistoryWidget);
    return repository;
  }

  function mountSettings(options: Partial<PriceHistoryOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<PriceHistoryOptions>) => void>();
    TestBed.createComponent(PriceHistorySettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
