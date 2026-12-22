import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  BannersSeed,
  provideBannersFakes,
} from '@marketplace/blocks/banners/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { PromoTileOptions } from '../promo-tile-options';
import { PromoTileSettings } from '../promo-tile-settings/promo-tile-settings';
import { PromoTileWidget } from '../promo-tile-widget/promo-tile-widget';

describe(PromoTileWidget, () => {
  it('says until when, and leaves out a code it doesn’t have', async () => {
    const promotion = promotionMother.build({
      status: 'active',
      code: undefined,
      endsAt: '2026-04-20T12:00:00Z',
    });
    mountPromoTile({ design: 'wide', seed: { promotions: [promotion] } });

    expect(await screen.findByText(/Until .*20/)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('leaves out what doesn’t run', async () => {
    const [first, second] = promotionMother.list(2, { status: 'active' });
    mountPromoTile({
      design: 'stacked',
      seed: { promotions: [first, { ...second, status: 'paused' }] },
    });

    await screen.findByText(first.name);
    expect(screen.queryByText(second.name)).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPromoTile({ seed: { promotions: [] } });

    const words = await screen.findByText('There are no promotions right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPromoTile({ seed: { promotions: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('There are no promotions right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPromoTile({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['square', 'wide', 'tall', 'stacked'])(
    'says what matters as “%s”',
    async (design) => {
      mountPromoTile({ design });

      expect(
        (await screen.findAllByText(promotionMother.list(1)[0].name)).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'Text of the button': 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ label: 'Something of our own' });
  });

  function mountPromoTile({
    seed = {
      promotions: promotionMother.list(4, {
        status: 'active',
        endsAt: '2027-04-20T12:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BannersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBannersFakes(seed),
        provideRouter([]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PromotionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PromoTileWidget);
    return repository;
  }

  function mountSettings(options: Partial<PromoTileOptions>) {
    const optionsChange = vi.fn<(options: Partial<PromoTileOptions>) => void>();
    TestBed.createComponent(PromoTileSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
