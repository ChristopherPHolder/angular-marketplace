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
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { DealCountdownOptions } from '../deal-countdown-options';
import { DealCountdownSettings } from '../deal-countdown-settings/deal-countdown-settings';
import { DealCountdownWidget } from '../deal-countdown-widget/deal-countdown-widget';

const promotion = promotionMother.build({
  id: 'demo:1',
  name: 'Spring sale',
  status: 'active',
  startsAt: new Date(Date.now() - 86_400_000).toISOString(),
  endsAt: new Date(Date.now() + 3 * 86_400_000 + 60_000).toISOString(),
});

describe(DealCountdownWidget, () => {
  it('says how long it lasts', async () => {
    mountDealCountdown({ design: 'bar' });

    expect(await screen.findByText('3 days and 0 hours left')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('leads to everything that is reduced', async () => {
    mountDealCountdown();

    const link = await screen.findByRole('link', {
      name: 'See what is reduced',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/discovery/deals/deals');
  });

  it('disappears when there is nothing to show', async () => {
    mountDealCountdown({ seed: { promotions: [] } });

    const words = await screen.findByText('Nothing is reduced at the moment');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDealCountdown({
      seed: { promotions: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nothing is reduced at the moment');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDealCountdown({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['numbers', 'bar', 'flip-clock'])(
    'says what matters as “%s”',
    async (design) => {
      mountDealCountdown({ design });

      expect(
        (await screen.findAllByText('Spring sale')).length,
      ).toBeGreaterThan(0);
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

  function mountDealCountdown({
    seed = { promotions: [promotion] },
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
    const repository = TestBed.inject(PromotionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DealCountdownWidget);
    return repository;
  }

  function mountSettings(options: Partial<DealCountdownOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<DealCountdownOptions>) => void>();
    TestBed.createComponent(DealCountdownSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
