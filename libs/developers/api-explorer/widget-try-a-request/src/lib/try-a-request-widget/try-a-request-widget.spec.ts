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
  ApiExplorerSeed,
  provideApiExplorerFakes,
} from '@marketplace/developers/api-explorer/testing';
import { TryARequestWidget } from '../try-a-request-widget/try-a-request-widget';

describe(TryARequestWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountTryARequest();
    await screen.findByLabelText(/^Path/);

    await fillInForm({ Path: 'Something of our own' });
    await userEvent.click(screen.getByRole('button', { name: 'Send request' }));

    expect(await screen.findByText('The request was sent')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sends nothing before it has what it needs', async () => {
    mountTryARequest();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send request' }),
    );

    expect(
      await screen.findByLabelText(/^Path/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('The request was sent')).toBeNull();
  });

  function mountTryARequest({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ApiExplorerSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideApiExplorerFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(TryARequestWidget);
  }
});
