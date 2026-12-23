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
  ConfiguratorSeed,
  provideConfiguratorFakes,
} from '@marketplace/product/configurator/testing';
import { PersonalisationWidget } from '../personalisation-widget/personalisation-widget';

describe(PersonalisationWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountPersonalisation();
    await screen.findByLabelText(/^What to write/);

    await fillInForm({ 'What to write': 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Ask for a sketch' }),
    );

    expect(await screen.findByText('The seller has your words')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sends nothing before it has what it needs', async () => {
    mountPersonalisation();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for a sketch' }),
    );

    expect(
      await screen.findByLabelText(/^What to write/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('The seller has your words')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountPersonalisation({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountPersonalisation({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ConfiguratorSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideConfiguratorFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(PersonalisationWidget);
  }
});
