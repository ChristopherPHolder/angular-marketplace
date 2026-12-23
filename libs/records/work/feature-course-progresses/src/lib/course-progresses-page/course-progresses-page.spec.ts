import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { courseProgressTitle } from '@marketplace/entities/course-progress/model';
import {
  courseProgressMother,
  provideCourseProgressRepositoryFake,
  CourseProgressRepositoryFake,
} from '@marketplace/entities/course-progress/testing';
import { CourseProgressesPage } from './course-progresses-page';

describe(CourseProgressesPage, () => {
  it('shows what there is', async () => {
    const one = courseProgressMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCourseProgressRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CourseProgressRepositoryFake).setCourseProgresses([one]);
    TestBed.createComponent(CourseProgressesPage);

    expect(
      (await screen.findAllByText(courseProgressTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
