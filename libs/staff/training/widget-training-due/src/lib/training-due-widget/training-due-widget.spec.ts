import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TrainingRepositoryFake,
  trainingMother,
} from '@marketplace/entities/training/testing';
import {
  TrainingSeed,
  provideTrainingFakes,
} from '@marketplace/staff/training/testing';
import { TrainingDueWidget } from '../training-due-widget/training-due-widget';

describe(TrainingDueWidget, () => {
  it('shows no more than the market wants', async () => {
    mountTrainingDue({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(trainingMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountTrainingDue({ label: 'In a tab' });

    await screen.findAllByText(trainingMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Training due' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountTrainingDue({
      seed: { trainings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText(
      'You are up to date with your training',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTrainingDue({ seed: { trainings: [] } });

    const words = await screen.findByText(
      'You are up to date with your training',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTrainingDue({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTrainingDue();

    expect(
      (await screen.findAllByText(trainingMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountTrainingDue({
    seed = {
      trainings: trainingMother.list(4, {
        status: 'open',
        userId: 'demo:1',
        dueAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TrainingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTrainingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(TrainingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TrainingDueWidget);
    return repository;
  }
});
