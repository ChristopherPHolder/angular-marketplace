import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ReviewStatus, reviewTitle } from '@marketplace/entities/review/model';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { provideCustomerRatingsFakes } from '@marketplace/field-service/customer-ratings/testing';
import { VisitRatingPage } from '../visit-rating-page/visit-rating-page';

describe(VisitRatingPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(reviewTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(reviewTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(reviewTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('leaves the record of it to those who work with it', async () => {
    openPage();

    await screen.findAllByText(reviewTitle(ONE));
    expect(screen.queryByText('Found helpful')).toBeNull();
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'pending' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Publish' }),
    );

    await expect
      .poll(() => fake.getReviews())
      .toMatchObject([{ status: 'published' }]);
  });

  const ONE = reviewMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: ReviewStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideCustomerRatingsFakes({ reviews: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(ReviewRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(VisitRatingPage);
    return fake;
  }
});
