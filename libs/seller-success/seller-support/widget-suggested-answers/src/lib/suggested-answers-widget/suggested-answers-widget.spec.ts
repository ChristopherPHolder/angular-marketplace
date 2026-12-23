import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SuggestedAnswersWidget } from '../suggested-answers-widget/suggested-answers-widget';

describe(SuggestedAnswersWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountSuggestedAnswers();
    const heading = await screen.findByText('Can I change a price?');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountSuggestedAnswers();

    expect(
      (await screen.findAllByText('When is money paid out?')).length,
    ).toBeGreaterThan(0);
  });

  function mountSuggestedAnswers(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SuggestedAnswersWidget);
  }
});
