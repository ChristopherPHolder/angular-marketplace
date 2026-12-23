import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  SchedulesSeed,
  provideSchedulesFakes,
} from '@marketplace/automation/schedules/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { NextRunsWidget } from '../next-runs-widget/next-runs-widget';

describe(NextRunsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountNextRuns({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(workflowMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountNextRuns({ label: 'In a tab' });

    await screen.findAllByText(workflowMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Running workflows' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountNextRuns({ seed: { workflows: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No workflow is on');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextRuns({ seed: { workflows: [] } });

    const words = await screen.findByText('No workflow is on');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextRuns({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNextRuns();

    expect(
      (await screen.findAllByText(workflowMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountNextRuns({
    seed = { workflows: workflowMother.list(4, { status: 'on' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SchedulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSchedulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(WorkflowRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextRunsWidget);
    return repository;
  }
});
