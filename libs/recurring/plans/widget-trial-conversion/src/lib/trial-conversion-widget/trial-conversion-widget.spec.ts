import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import {
  PlansSeed,
  providePlansFakes,
} from '@marketplace/recurring/plans/testing';
import { TrialConversionWidget } from '../trial-conversion-widget/trial-conversion-widget';

describe(TrialConversionWidget, () => {
  it('adds up what counts', async () => {
    mountTrialConversion();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountTrialConversion({
      seed: { plans: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no plans');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTrialConversion({ seed: { plans: [] } });

    const words = await screen.findByText('There are no plans');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTrialConversion({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTrialConversion({
    seed = { plans: planMother.list(4, { status: 'offered' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PlansSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePlansFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TrialConversionWidget);
    return repository;
  }
});
