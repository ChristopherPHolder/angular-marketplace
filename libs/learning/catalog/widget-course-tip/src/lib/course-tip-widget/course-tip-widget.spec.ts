import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { courseTitle } from '@marketplace/entities/course/model';
import {
  CourseRepositoryFake,
  courseMother,
} from '@marketplace/entities/course/testing';
import {
  CatalogSeed,
  provideCatalogFakes,
} from '@marketplace/learning/catalog/testing';
import { CourseTipWidget } from '../course-tip-widget/course-tip-widget';

const course = courseMother.build({ id: 'demo:1', status: 'published' });

describe(CourseTipWidget, () => {
  it('leads to all about it', async () => {
    mountCourseTip();

    const link = await screen.findByRole('link', {
      name: 'Open a course for you',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/learning/catalog');
  });

  it('disappears when there is nothing to show', async () => {
    mountCourseTip({ seed: { courses: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No course is offered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCourseTip({ seed: { courses: [] } });

    const words = await screen.findByText('No course is offered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCourseTip({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCourseTip();

    expect(
      (await screen.findAllByText(courseTitle(course))).length,
    ).toBeGreaterThan(0);
  });

  function mountCourseTip({
    seed = { courses: [course] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CatalogSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCatalogFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CourseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CourseTipWidget);
    return repository;
  }
});
