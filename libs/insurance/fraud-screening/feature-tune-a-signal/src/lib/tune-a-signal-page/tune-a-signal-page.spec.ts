import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideFraudScreeningFakes } from '@marketplace/insurance/fraud-screening/testing';
import { TuneASignalPage } from '../tune-a-signal-page/tune-a-signal-page';

describe(TuneASignalPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the signal' });
    await fillInForm({ 'Signal name': 'Harbour', 'Threshold score': 5 });
    await fillInForm({ Then: 'Note it' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the signal' }),
    );

    expect(
      await screen.findByText('New claims are scored this way.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { signalName: 'Harbour' } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the signal' });
    await fillInForm({ 'Signal name': 'Harbour', 'Threshold score': 5 });
    await fillInForm({ Then: 'Note it' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the signal' }),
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
      await screen.findByRole('button', { name: 'Save the signal' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH =
    'markets/wheels/settings/insurance/fraud-screening/tune-a-signal';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideFraudScreeningFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(TuneASignalPage);
    return api;
  }
});
