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
import { reviewTitle } from '@marketplace/entities/review/model';
import {
  reviewMother,
  provideReviewRepositoryFake,
  ReviewRepositoryFake,
} from '@marketplace/entities/review/testing';
import { ReviewRecordPage } from './review-record-page';

describe(ReviewRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = reviewMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideReviewRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ReviewRepositoryFake).setReviews([one]);
    TestBed.createComponent(ReviewRecordPage);

    expect(
      (await screen.findAllByText(reviewTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
