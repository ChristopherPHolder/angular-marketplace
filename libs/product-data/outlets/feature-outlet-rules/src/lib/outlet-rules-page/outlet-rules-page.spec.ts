import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideOutletsFakes } from '@marketplace/product-data/outlets/testing';
import { OutletRulesPage } from '../outlet-rules-page/outlet-rules-page';

describe(OutletRulesPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the rules' });
    await fillInForm({ 'Smallest completeness in percent': 5 });
    await fillInForm({ 'How often?': 'Every hour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rules' }),
    );

    expect(
      await screen.findByText('Saved. The next update follows them.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { smallestCompletenessPercent: 5 } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the rules' });
    await fillInForm({ 'Smallest completeness in percent': 5 });
    await fillInForm({ 'How often?': 'Every hour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rules' }),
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
      await screen.findByRole('button', { name: 'Save the rules' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/product-data/outlets/outlet-rules';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideOutletsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(OutletRulesPage);
    return api;
  }
});
