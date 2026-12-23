import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import {
  FirstDaysSeed,
  provideFirstDaysFakes,
} from '@marketplace/staff/first-days/testing';
import { FirstDaysProgressWidget } from '../first-days-progress-widget/first-days-progress-widget';

describe(FirstDaysProgressWidget, () => {
  it('adds up what counts', async () => {
    mountFirstDaysProgress();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountFirstDaysProgress({
      seed: { tasks: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText(
      'There is no plan for your first days',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFirstDaysProgress({ seed: { tasks: [] } });

    const words = await screen.findByText(
      'There is no plan for your first days',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFirstDaysProgress({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountFirstDaysProgress({
    seed = {
      tasks: taskMother.list(4, { status: 'done', assigneeId: 'demo:1' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: FirstDaysSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFirstDaysFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FirstDaysProgressWidget);
    return repository;
  }
});
