import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';
import {
  EnvironmentsSeed,
  provideEnvironmentsFakes,
} from '@marketplace/integrations/environments/testing';
import { PendingPromotionWidget } from '../pending-promotion-widget/pending-promotion-widget';

describe(PendingPromotionWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPendingPromotion({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(releaseMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountPendingPromotion({ label: 'In a tab' });

    await screen.findAllByText(releaseMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Waiting to go live' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPendingPromotion({
      seed: { releases: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing waits to go live');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPendingPromotion({ seed: { releases: [] } });

    const words = await screen.findByText('Nothing waits to go live');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPendingPromotion({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPendingPromotion();

    expect(
      (await screen.findAllByText(releaseMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountPendingPromotion({
    seed = {
      releases: releaseMother.list(4, {
        status: 'planned',
        plannedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EnvironmentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEnvironmentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ReleaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PendingPromotionWidget);
    return repository;
  }
});
