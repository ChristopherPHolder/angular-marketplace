import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAbuseScreeningFakes } from '@marketplace/returns-center/abuse-screening/testing';
import { SetReturnLimitsPage } from '../set-return-limits-page/set-return-limits-page';

describe(SetReturnLimitsPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the limits' });
    await fillInForm({ 'Returns allowed in ninety days': 5 });
    await fillInForm({ 'Above the limit': 'Check by hand' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the limits' }),
    );

    expect(
      await screen.findByText('The limits apply to new requests.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { returnsAllowedNinety: 5 } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the limits' });
    await fillInForm({ 'Returns allowed in ninety days': 5 });
    await fillInForm({ 'Above the limit': 'Check by hand' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the limits' }),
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
      await screen.findByRole('button', { name: 'Save the limits' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH =
    'markets/wheels/settings/returns-center/abuse-screening/set-return-limits';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideAbuseScreeningFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(SetReturnLimitsPage);
    return api;
  }
});
