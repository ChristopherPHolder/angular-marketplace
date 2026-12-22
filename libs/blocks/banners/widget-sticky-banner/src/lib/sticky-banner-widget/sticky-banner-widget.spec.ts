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
import { StickyBannerOptions } from '../sticky-banner-options';
import { StickyBannerSettings } from '../sticky-banner-settings/sticky-banner-settings';
import { StickyBannerWidget } from '../sticky-banner-widget/sticky-banner-widget';

describe(StickyBannerWidget, () => {
  it('goes away when somebody closes it', async () => {
    mountStickyBanner();
    await screen.findAllByText(promotionMother.list(1)[0].name);

    await userEvent.click(
      screen.getByRole('button', { name: 'Close', hidden: true }),
    );

    expect(screen.queryByText(promotionMother.list(1)[0].name)).toBeNull();
  });

  it('opens the tab at the side on request', async () => {
    mountStickyBanner({ design: 'side-tab' });
    const tab = await screen.findByRole('button', {
      expanded: false,
      hidden: true,
    });

    await userEvent.click(tab);

    expect(tab.getAttribute('aria-expanded')).toBe('true');
    expect(
      screen
        .getByRole('link', { name: 'Have a look', hidden: true })
        .closest('[inert]'),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountStickyBanner({ seed: { promotions: [] } });

    const words = await screen.findByText('There are no promotions right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountStickyBanner({
      seed: { promotions: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There are no promotions right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStickyBanner({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['bottom-bar', 'corner-card', 'side-tab'])(
    'says what matters as “%s”',
    async (design) => {
      mountStickyBanner({ design });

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

  function mountStickyBanner({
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
    TestBed.createComponent(StickyBannerWidget);
    return repository;
  }

  function mountSettings(options: Partial<StickyBannerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<StickyBannerOptions>) => void>();
    TestBed.createComponent(StickyBannerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
