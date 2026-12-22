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
import { AnnouncementStripOptions } from '../announcement-strip-options';
import { AnnouncementStripSettings } from '../announcement-strip-settings/announcement-strip-settings';
import { AnnouncementStripWidget } from '../announcement-strip-widget/announcement-strip-widget';

describe(AnnouncementStripWidget, () => {
  it('goes away when somebody closes it', async () => {
    mountAnnouncementStrip();
    await screen.findAllByText(promotionMother.list(1)[0].name);

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(screen.queryByText(promotionMother.list(1)[0].name)).toBeNull();
  });

  it('brings the next one when somebody asks for it', async () => {
    mountAnnouncementStrip({ design: 'rotating' });
    const [first, second] = promotionMother.list(2);
    const isShown = (name: string) =>
      !screen.getByText(name).closest('[inert]');
    await screen.findByText(first.name);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(() => isShown(second.name)).toBe(true);
    expect(isShown(first.name)).toBe(false);
  });

  it('disappears when there is nothing to show', async () => {
    mountAnnouncementStrip({ seed: { promotions: [] } });

    const words = await screen.findByText('There are no promotions right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAnnouncementStrip({
      seed: { promotions: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There are no promotions right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAnnouncementStrip({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['single-line', 'rotating', 'with-countdown', 'with-buttons'])(
    'says what matters as “%s”',
    async (design) => {
      mountAnnouncementStrip({ design });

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

  function mountAnnouncementStrip({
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
    TestBed.createComponent(AnnouncementStripWidget);
    return repository;
  }

  function mountSettings(options: Partial<AnnouncementStripOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<AnnouncementStripOptions>) => void>();
    TestBed.createComponent(AnnouncementStripSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
