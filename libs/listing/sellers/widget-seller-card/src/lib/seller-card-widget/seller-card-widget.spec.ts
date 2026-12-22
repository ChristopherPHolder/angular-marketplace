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
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import {
  SellersSeed,
  provideSellersFakes,
} from '@marketplace/listing/sellers/testing';
import { SellerCardOptions } from '../seller-card-options';
import { SellerCardSettings } from '../seller-card-settings/seller-card-settings';
import { SellerCardWidget } from '../seller-card-widget/seller-card-widget';

const seller = sellerMother.build({
  id: 'demo:1',
  status: 'active',
  name: 'Harbour & Pine',
  rating: 4.8,
});
const listing = listingMother.build({ id: 'demo:2', sellerId: 'demo:1' });

describe(SellerCardWidget, () => {
  it('starts a message about this listing', async () => {
    mountSellerCard();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Write a message' }),
    );

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      {
        name: 'message.start',
        params: { sellerId: 'demo:1', listingId: 'demo:2' },
      },
    ]);
  });

  it('leads to everything about them', async () => {
    mountSellerCard({ design: 'detailed' });

    const link = await screen.findByRole('link', { name: 'Harbour & Pine' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/listing/sellers/demo:1');
  });

  it('needs a page that is about one', async () => {
    mountSellerCard({ context: {} });

    expect(
      await screen.findByText('Open a listing to see who sells it'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSellerCard({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['compact', 'detailed', 'banner', 'with-map'])(
    'says what matters as “%s”',
    async (design) => {
      mountSellerCard({ design });

      expect(
        (await screen.findAllByText('Harbour & Pine')).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({
      'Heading for the design with a map': 'Something of our own',
    });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountSellerCard({
    seed = { listings: [listing], sellers: [seller] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SellersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:2' }, ...placed }),
        provideSellersFakes(seed),
        provideRouter([]),
        provideActionsFake(),
      ],
    });
    const repository = TestBed.inject(SellerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SellerCardWidget);
    return repository;
  }

  function mountSettings(options: Partial<SellerCardOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SellerCardOptions>) => void>();
    TestBed.createComponent(SellerCardSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
