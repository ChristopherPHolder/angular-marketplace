import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideFeedsFakes } from '@marketplace/catalog-ops/feeds/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { MapFeedFieldsPage } from '../map-feed-fields-page/map-feed-fields-page';

describe(MapFeedFieldsPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save mapping' });
    await fillInForm({
      'Name field': 'Harbour',
      'Price field': 'Harbour',
      'Stock field': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save mapping' }),
    );

    expect(
      await screen.findByText('Saved. The next run uses it.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { nameField: 'Harbour' } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save mapping' });
    await fillInForm({
      'Name field': 'Harbour',
      'Price field': 'Harbour',
      'Stock field': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save mapping' }),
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
      await screen.findByRole('button', { name: 'Save mapping' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/catalog-ops/feeds/map-feed-fields';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideFeedsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(MapFeedFieldsPage);
    return api;
  }
});
