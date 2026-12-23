import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { courseTitle } from '@marketplace/entities/course/model';
import {
  courseMother,
  provideCourseRepositoryFake,
  CourseRepositoryFake,
} from '@marketplace/entities/course/testing';
import { CoursesPage } from './courses-page';

describe(CoursesPage, () => {
  it('shows what there is', async () => {
    const one = courseMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCourseRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CourseRepositoryFake).setCourses([one]);
    TestBed.createComponent(CoursesPage);

    expect(
      (await screen.findAllByText(courseTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
