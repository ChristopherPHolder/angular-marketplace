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
import { SampleRequestWidget } from '../sample-request-widget/sample-request-widget';

describe(SampleRequestWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountSampleRequest();
    await screen.findByLabelText(/^Which sample/);

    await fillInForm({
      'Which sample': 'Something of our own',
      'Where to send it': 'Is it still for sale?',
    });
    await userEvent.click(screen.getByRole('button', { name: 'Send me one' }));

    expect(await screen.findByText('The sample is on the list')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sends nothing before it has what it needs', async () => {
    mountSampleRequest();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send me one' }),
    );

    expect(
      await screen.findByLabelText(/^Which sample/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('The sample is on the list')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountSampleRequest({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountSampleRequest({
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
    TestBed.createComponent(SampleRequestWidget);
  }
});
