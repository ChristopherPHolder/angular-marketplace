import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import {
  SlotsSeed,
  provideSlotsFakes,
} from '@marketplace/merchandising/slots/testing';
import { UnsoldSlotsWidget } from '../unsold-slots-widget/unsold-slots-widget';

describe(UnsoldSlotsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUnsoldSlots({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(promotionMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountUnsoldSlots({ label: 'In a tab' });

    await screen.findAllByText(promotionMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Slots still free' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUnsoldSlots({
      seed: { promotions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every slot is sold');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnsoldSlots({ seed: { promotions: [] } });

    const words = await screen.findByText('Every slot is sold');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnsoldSlots({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnsoldSlots();

    expect(
      (await screen.findAllByText(promotionMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnsoldSlots({
    seed = {
      promotions: promotionMother.list(4, {
        status: 'planned',
        startsAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SlotsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSlotsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PromotionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnsoldSlotsWidget);
    return repository;
  }
});
