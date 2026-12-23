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
import { DaysRemainingWidget } from '../days-remaining-widget/days-remaining-widget';

describe(DaysRemainingWidget, () => {
  it('counts down to the next one', async () => {
    mountDaysRemaining();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountDaysRemaining({ seed: { goals: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No target is running')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountDaysRemaining({ seed: { goals: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No target is running');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDaysRemaining({ seed: { goals: [] } });

    const words = await screen.findByText('No target is running');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDaysRemaining({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDaysRemaining({
    seed = {
      goals: [
        goalMother.build({
          id: 'demo:1',
          status: 'on-track',
          dueAt: '2030-05-04T10:00:00Z',
        }),
      ],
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
    TestBed.createComponent(DaysRemainingWidget);
    return repository;
  }
});
