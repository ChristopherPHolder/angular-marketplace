import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePunchoutFakes } from '@marketplace/procurement/punchout/testing';
import { ConnectABuyingSystemPage } from '../connect-a-buying-system-page/connect-a-buying-system-page';

describe(ConnectABuyingSystemPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the connection' });
    await fillInForm({
      'System name': 'Harbour',
      Protocol: 'cXML',
      'Sender identity': 'Harbour',
    });
    await fillInForm({
      'Return address': 'https://harbour.example/file',
      'Shared secret reference': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the connection' }),
    );

    expect(
      await screen.findByText('Saved. Run a test visit next.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { systemName: 'Harbour' } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the connection' });
    await fillInForm({
      'System name': 'Harbour',
      Protocol: 'cXML',
      'Sender identity': 'Harbour',
    });
    await fillInForm({
      'Return address': 'https://harbour.example/file',
      'Shared secret reference': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the connection' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it can’t load', async () => {
    const api = openPage((fake) => fake.fail('GET', PATH, 503));
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(PATH, {});
    await userEvent.click(again);

    expect(
      await screen.findByRole('button', { name: 'Save the connection' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH =
    'markets/wheels/settings/procurement/punchout/connect-a-buying-system';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        providePunchoutFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(ConnectABuyingSystemPage);
    return api;
  }
});
