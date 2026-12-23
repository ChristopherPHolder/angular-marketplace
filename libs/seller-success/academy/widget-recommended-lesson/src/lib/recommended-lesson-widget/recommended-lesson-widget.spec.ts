import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CourseRepositoryFake,
  courseMother,
} from '@marketplace/entities/course/testing';
import {
  AcademySeed,
  provideAcademyFakes,
} from '@marketplace/seller-success/academy/testing';
import { RecommendedLessonWidget } from '../recommended-lesson-widget/recommended-lesson-widget';

describe(RecommendedLessonWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountRecommendedLesson({
      seed: { courses: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no courses yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRecommendedLesson({ seed: { courses: [] } });

    const words = await screen.findByText('There are no courses yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRecommendedLesson({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRecommendedLesson();

    expect(
      (await screen.findAllByText(courseMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountRecommendedLesson({
    seed = { courses: courseMother.list(4, { status: 'published' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AcademySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAcademyFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CourseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RecommendedLessonWidget);
    return repository;
  }
});
