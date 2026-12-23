import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { taskTitle } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import {
  MonthEndSeed,
  provideMonthEndFakes,
} from '@marketplace/finance/month-end/testing';
import { ClosingProgressWidget } from '../closing-progress-widget/closing-progress-widget';

const task = taskMother.build({ id: 'demo:1', status: 'doing', kind: 'check' });

describe(ClosingProgressWidget, () => {
  it('says how far it is', async () => {
    mountClosingProgress();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('In progress');
  });

  it('says what happens next', async () => {
    mountClosingProgress();

    expect(
      await screen.findByText('Finish it before the month is closed.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountClosingProgress({
      seed: { tasks: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is being checked');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountClosingProgress({ seed: { tasks: [] } });

    const words = await screen.findByText('Nothing is being checked');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountClosingProgress({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountClosingProgress();

    expect(
      (await screen.findAllByText(taskTitle(task))).length,
    ).toBeGreaterThan(0);
  });

  function mountClosingProgress({
    seed = { tasks: [task] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MonthEndSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMonthEndFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ClosingProgressWidget);
    return repository;
  }
});
