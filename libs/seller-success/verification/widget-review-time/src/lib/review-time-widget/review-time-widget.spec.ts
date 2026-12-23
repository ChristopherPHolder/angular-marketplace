import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ReviewTimeWidget } from '../review-time-widget/review-time-widget';

describe(ReviewTimeWidget, () => {
  it('numbers the steps in their order', async () => {
    mountReviewTime();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*Check/);
  });

  it('says what matters', async () => {
    mountReviewTime();

    expect((await screen.findAllByText('Upload')).length).toBeGreaterThan(0);
  });

  function mountReviewTime(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ReviewTimeWidget);
  }
});
