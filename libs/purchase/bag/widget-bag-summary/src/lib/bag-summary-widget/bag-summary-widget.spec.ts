import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import { BagSeed, provideBagFakes } from '@marketplace/purchase/bag/testing';
import { BagSummaryOptions } from '../bag-summary-options';
import { BagSummarySettings } from '../bag-summary-settings/bag-summary-settings';
import { BagSummaryWidget } from '../bag-summary-widget/bag-summary-widget';

const listings = [
  listingMother.build({
    id: 'demo:1',
    title: 'Road bike',
    price: { amount: 900, currency: 'EUR' },
    quantity: 3,
  }),
  listingMother.build({
    id: 'demo:2',
    title: 'Helmet',
    price: { amount: 80, currency: 'EUR' },
    quantity: 5,
  }),
];

describe(BagSummaryWidget, () => {
  it('adds up what is in it', async () => {
    mountBagSummary({ design: 'panel' });

    expect(await screen.findByText('€1,060')).toBeInstanceOf(HTMLElement);
  });

  it('adds up again when somebody takes something out', async () => {
    mountBagSummary({ design: 'panel' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Take Road bike out' }),
    );

    expect(await screen.findByText('€160')).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(BagStore).lines()).toEqual([
      { listingId: 'demo:2', quantity: 2 },
    ]);
  });

  it('slides in when somebody opens it', async () => {
    mountBagSummary({ design: 'drawer' });

    await userEvent.click(
      await screen.findByRole('button', { name: /Your bag/ }),
    );

    expect(
      await screen.findByRole('dialog', { name: 'Your bag' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBagSummary({ refusal: 503 });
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

  function mountBagSummary({
    seed = { listings },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BagSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBagFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    const bag = TestBed.inject(BagStore);
    bag.add('demo:1');
    bag.add('demo:2', 2);
    TestBed.createComponent(BagSummaryWidget);
    return repository;
  }

  function mountSettings(options: Partial<BagSummaryOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<BagSummaryOptions>) => void>();
    TestBed.createComponent(BagSummarySettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
