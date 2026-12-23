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
import { courseTitle } from '@marketplace/entities/course/model';
import {
  courseMother,
  provideCourseRepositoryFake,
  CourseRepositoryFake,
} from '@marketplace/entities/course/testing';
import { CourseRecordPage } from './course-record-page';

describe(CourseRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = courseMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCourseRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CourseRepositoryFake).setCourses([one]);
    TestBed.createComponent(CourseRecordPage);

    expect(
      (await screen.findAllByText(courseTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
