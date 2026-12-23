import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AdviceSeed,
  provideAdviceFakes,
} from '@marketplace/product/advice/testing';
import { NeedsQuizWidget } from '../needs-quiz-widget/needs-quiz-widget';

describe(NeedsQuizWidget, () => {
  it('ends with advice', async () => {
    mountNeedsQuiz();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Now and then' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Just me' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'The price' }),
    );

    expect((await screen.findByRole('status')).textContent).toContain(
      'Keep it simple',
    );
  });

  it('advises something else to who answers otherwise', async () => {
    mountNeedsQuiz();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Every day' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'A whole household' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'The newest features' }),
    );

    expect((await screen.findByRole('status')).textContent).toContain(
      'Take the best',
    );
  });

  it('says what matters', async () => {
    mountNeedsQuiz();

    expect(
      (
        await screen.findAllByText('How often will you use it?', {
          selector: 'h3',
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountNeedsQuiz({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: AdviceSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAdviceFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(NeedsQuizWidget);
  }
});
