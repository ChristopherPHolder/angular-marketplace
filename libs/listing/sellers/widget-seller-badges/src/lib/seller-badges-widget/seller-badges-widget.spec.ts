import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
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
import { SellerBadgesOptions } from '../seller-badges-options';
import { SellerBadgesSettings } from '../seller-badges-settings/seller-badges-settings';
import { SellerBadgesWidget } from '../seller-badges-widget/seller-badges-widget';

const seller = sellerMother.build({
  id: 'demo:1',
  verified: true,
  answersWithin: 3,
  rating: 4.8,
  sales: 212,
});
const listing = listingMother.build({ id: 'demo:2', sellerId: 'demo:1' });

describe(SellerBadgesWidget, () => {
  it('names them all', async () => {
    mountSellerBadges({ design: 'chips' });

    const all = await screen.findByRole('group', {
      name: 'Good to know about this seller',
    });
    expect(all.querySelectorAll('ds-chip')).toHaveLength(4);
  });

  it('is a list where a market wants columns', async () => {
    mountSellerBadges({ design: 'columns' });

    expect(await screen.findAllByRole('listitem')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountSellerBadges({
      seed: {
        listings: [listing],
        sellers: [
          {
            ...seller,
            verified: false,
            answersWithin: 48,
            rating: 3.2,
            sales: 2,
          },
        ],
      },
    });

    const words = await screen.findByText('This seller is new here');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSellerBadges({
      seed: {
        listings: [listing],
        sellers: [
          {
            ...seller,
            verified: false,
            answersWithin: 48,
            rating: 3.2,
            sales: 2,
          },
        ],
      },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('This seller is new here');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountSellerBadges({ context: {} });

    expect(
      await screen.findByText('Open a listing to see who sells it'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSellerBadges({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['chips', 'columns'])('says what matters as “%s”', async (design) => {
    mountSellerBadges({ design });

    expect(
      (await screen.findAllByText('Papers checked by us')).length,
    ).toBeGreaterThan(0);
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

  function mountSellerBadges({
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
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(SellerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SellerBadgesWidget);
    return repository;
  }

  function mountSettings(options: Partial<SellerBadgesOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SellerBadgesOptions>) => void>();
    TestBed.createComponent(SellerBadgesSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
