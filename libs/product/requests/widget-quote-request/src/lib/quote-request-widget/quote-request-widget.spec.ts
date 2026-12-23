import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RequestsSeed,
  provideRequestsFakes,
} from '@marketplace/product/requests/testing';
import { QuoteRequestWidget } from '../quote-request-widget/quote-request-widget';

describe(QuoteRequestWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountQuoteRequest();
    await screen.findByLabelText(/^How many/);

    await fillInForm({
      'How many': 12,
      'What else we should know': 'Is it still for sale?',
    });
    await userEvent.click(
      screen.getByRole('button', { name: 'Ask for a price' }),
    );

    expect(
      await screen.findByText('Your request is on its way'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sends nothing before it has what it needs', async () => {
    mountQuoteRequest();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for a price' }),
    );

    expect(
      await screen.findByLabelText(/^How many/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Your request is on its way')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountQuoteRequest({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountQuoteRequest({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: RequestsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideRequestsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(QuoteRequestWidget);
  }
});
