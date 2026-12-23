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
  PreviewsSeed,
  providePreviewsFakes,
} from '@marketplace/product/previews/testing';
import { TryItOnWidget } from '../try-it-on-widget/try-it-on-widget';

describe(TryItOnWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountTryItOn();
    await screen.findByLabelText(/^Which day/);

    await fillInForm({ 'Which day': '2030-05-04' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Ask to try it' }),
    );

    expect(await screen.findByText('The seller answers soon')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sends nothing before it has what it needs', async () => {
    mountTryItOn();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask to try it' }),
    );

    expect(
      await screen.findByLabelText(/^Which day/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('The seller answers soon')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountTryItOn({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountTryItOn({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: PreviewsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePreviewsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(TryItOnWidget);
  }
});
