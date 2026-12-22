import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAlertsFakes } from '@marketplace/insights/alerts/testing';
import { CreateAnAlertPage } from '../create-an-alert-page/create-an-alert-page';

describe(CreateAnAlertPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Watch this' });
    await fillInForm({
      'Which number': 'Views',
      'When it': 'Falls',
      'By how many percent': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Watch this' }),
    );

    expect(await screen.findByText('We are watching.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { byManyPercent: 5 } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Watch this' });
    await fillInForm({
      'Which number': 'Views',
      'When it': 'Falls',
      'By how many percent': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Watch this' }),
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
      await screen.findByRole('button', { name: 'Watch this' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/insights/alerts/create-an-alert';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideAlertsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(CreateAnAlertPage);
    return api;
  }
});
