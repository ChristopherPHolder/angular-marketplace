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
import { MadeToOrderWidget } from '../made-to-order-widget/made-to-order-widget';

describe(MadeToOrderWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountMadeToOrder();
    await screen.findByLabelText(/^Width in cm/);

    await fillInForm({ 'Width in cm': 12, 'Height in cm': 12 });
    await userEvent.click(
      screen.getByRole('button', { name: 'Ask the maker' }),
    );

    expect(
      await screen.findByText('The maker has your measures'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sends nothing before it has what it needs', async () => {
    mountMadeToOrder();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask the maker' }),
    );

    expect(
      await screen.findByLabelText(/^Width in cm/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('The maker has your measures')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountMadeToOrder({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountMadeToOrder({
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
    TestBed.createComponent(MadeToOrderWidget);
  }
});
