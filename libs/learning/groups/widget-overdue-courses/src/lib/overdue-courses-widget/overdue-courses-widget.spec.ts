import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CourseProgressRepositoryFake,
  courseProgressMother,
} from '@marketplace/entities/course-progress/testing';
import {
  GroupsSeed,
  provideGroupsFakes,
} from '@marketplace/learning/groups/testing';
import { OverdueCoursesWidget } from '../overdue-courses-widget/overdue-courses-widget';

describe(OverdueCoursesWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountOverdueCourses({
      seed: { courseProgresses: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody is behind');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOverdueCourses({ seed: { courseProgresses: [] } });

    const words = await screen.findByText('Nobody is behind');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOverdueCourses({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOverdueCourses();

    expect(
      (
        await screen.findAllByText(courseProgressMother.list(1)[0].courseName, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountOverdueCourses({
    seed = {
      courseProgresses: courseProgressMother.list(4, {
        status: 'started',
        startedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: GroupsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGroupsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CourseProgressRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OverdueCoursesWidget);
    return repository;
  }
});
