import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import {
  QuotasSeed,
  provideQuotasFakes,
} from '@marketplace/quoting/quotas/testing';
import { MyAttainmentWidget } from '../my-attainment-widget/my-attainment-widget';

describe(MyAttainmentWidget, () => {
  it('adds up what counts', async () => {
    mountMyAttainment();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountMyAttainment({ seed: { goals: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('You have no target');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMyAttainment({ seed: { goals: [] } });

    const words = await screen.findByText('You have no target');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMyAttainment({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMyAttainment({
    seed = {
      goals: goalMother.list(4, { status: 'reached', ownerId: 'demo:1' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: QuotasSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQuotasFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(GoalRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MyAttainmentWidget);
    return repository;
  }
});
