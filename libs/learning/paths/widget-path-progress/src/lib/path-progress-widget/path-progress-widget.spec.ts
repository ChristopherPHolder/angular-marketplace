import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CourseProgressRepositoryFake,
  courseProgressMother,
} from '@marketplace/entities/course-progress/testing';
import {
  PathsSeed,
  providePathsFakes,
} from '@marketplace/learning/paths/testing';
import { PathProgressWidget } from '../path-progress-widget/path-progress-widget';

describe(PathProgressWidget, () => {
  it('adds up what counts', async () => {
    mountPathProgress();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountPathProgress({
      seed: { courseProgresses: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('You have no path yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPathProgress({ seed: { courseProgresses: [] } });

    const words = await screen.findByText('You have no path yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPathProgress({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPathProgress({
    seed = {
      courseProgresses: courseProgressMother.list(4, { status: 'finished' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PathsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePathsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CourseProgressRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PathProgressWidget);
    return repository;
  }
});
