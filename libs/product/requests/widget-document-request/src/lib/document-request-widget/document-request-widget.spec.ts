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
import { DocumentRequestWidget } from '../document-request-widget/document-request-widget';

describe(DocumentRequestWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountDocumentRequest();
    await screen.findByLabelText(/^Which document/);

    await fillInForm({ 'Which document': 'Manual' });
    await userEvent.click(screen.getByRole('button', { name: 'Ask for it' }));

    expect(
      await screen.findByText('The seller knows what you need'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('needs a page that is about one', async () => {
    mountDocumentRequest({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountDocumentRequest({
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
    TestBed.createComponent(DocumentRequestWidget);
  }
});
