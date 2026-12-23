import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import {
  MilestonesSeed,
  provideMilestonesFakes,
} from '@marketplace/projects/milestones/testing';
import { NextMilestoneWidget } from '../next-milestone-widget/next-milestone-widget';

describe(NextMilestoneWidget, () => {
  it('counts down to the next one', async () => {
    mountNextMilestone();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextMilestone({ seed: { goals: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No milestone is ahead')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountNextMilestone({ seed: { goals: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No milestone is ahead');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextMilestone({ seed: { goals: [] } });

    const words = await screen.findByText('No milestone is ahead');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextMilestone({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextMilestone({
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
    readonly seed?: MilestonesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMilestonesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(GoalRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextMilestoneWidget);
    return repository;
  }
});
