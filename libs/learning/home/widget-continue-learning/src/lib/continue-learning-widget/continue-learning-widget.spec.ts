import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CourseProgressRepositoryFake,
  courseProgressMother,
} from '@marketplace/entities/course-progress/testing';
import { HomeSeed, provideHomeFakes } from '@marketplace/learning/home/testing';
import { ContinueLearningWidget } from '../continue-learning-widget/continue-learning-widget';

describe(ContinueLearningWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountContinueLearning({
      seed: { courseProgresses: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('You have started nothing');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountContinueLearning({ seed: { courseProgresses: [] } });

    const words = await screen.findByText('You have started nothing');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountContinueLearning({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountContinueLearning();

    expect(
      (
        await screen.findAllByText(courseProgressMother.list(1)[0].courseName, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountContinueLearning({
    seed = {
      courseProgresses: courseProgressMother.list(4, {
        status: 'started',
        userId: 'demo:1',
        seenAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CourseProgressRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ContinueLearningWidget);
    return repository;
  }
});
