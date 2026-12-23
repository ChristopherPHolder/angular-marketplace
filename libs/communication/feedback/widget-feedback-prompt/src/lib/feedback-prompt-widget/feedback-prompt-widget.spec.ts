import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  FeedbackSeed,
  provideFeedbackFakes,
} from '@marketplace/communication/feedback/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { FeedbackPromptWidget } from '../feedback-prompt-widget/feedback-prompt-widget';

describe(FeedbackPromptWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountFeedbackPrompt();
    await screen.findByLabelText(/^What could be better/);

    await fillInForm({ 'What could be better': 'Is it still for sale?' });
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));

    expect(await screen.findByText('Thank you for telling us')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sends nothing before it has what it needs', async () => {
    mountFeedbackPrompt();

    await userEvent.click(await screen.findByRole('button', { name: 'Send' }));

    expect(
      await screen.findByLabelText(/^What could be better/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Thank you for telling us')).toBeNull();
  });

  function mountFeedbackPrompt({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: FeedbackSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFeedbackFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(FeedbackPromptWidget);
  }
});
