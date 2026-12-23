import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideQuestionnairesFakes } from '@marketplace/blocks/questionnaires/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { PollWidget } from '../poll-widget/poll-widget';

describe(PollWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountPoll();
    await screen.findByLabelText(/^Your pick/);

    await fillInForm({ 'Your pick': 'More sellers' });
    await userEvent.click(screen.getByRole('button', { name: 'Vote' }));

    expect(await screen.findByText('Your vote is in')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountPoll({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ConfigurationLayer } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQuestionnairesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(PollWidget);
  }
});
