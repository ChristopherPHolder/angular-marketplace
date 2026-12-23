import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import {
  CleaningSeed,
  provideCleaningFakes,
} from '@marketplace/facilities/cleaning/testing';
import { NextRoundWidget } from '../next-round-widget/next-round-widget';

describe(NextRoundWidget, () => {
  it('counts down to the next one', async () => {
    mountNextRound();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextRound({ seed: { tasks: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No round is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountNextRound({ seed: { tasks: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No round is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextRound({ seed: { tasks: [] } });

    const words = await screen.findByText('No round is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextRound({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextRound({
    seed = {
      tasks: [
        taskMother.build({
          id: 'demo:1',
          status: 'open',
          dueAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CleaningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCleaningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextRoundWidget);
    return repository;
  }
});
