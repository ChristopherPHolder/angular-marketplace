import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { courseProgressTitle } from '@marketplace/entities/course-progress/model';
import {
  courseProgressMother,
  provideCourseProgressRepositoryFake,
  CourseProgressRepositoryFake,
} from '@marketplace/entities/course-progress/testing';
import { CourseProgressRecordPage } from './course-progress-record-page';

describe(CourseProgressRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = courseProgressMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCourseProgressRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CourseProgressRepositoryFake).setCourseProgresses([one]);
    TestBed.createComponent(CourseProgressRecordPage);

    expect(
      (await screen.findAllByText(courseProgressTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
