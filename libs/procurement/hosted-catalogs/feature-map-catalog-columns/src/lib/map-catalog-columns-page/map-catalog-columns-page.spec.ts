import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHostedCatalogsFakes } from '@marketplace/procurement/hosted-catalogs/testing';
import { MapCatalogColumnsPage } from '../map-catalog-columns-page/map-catalog-columns-page';

describe(MapCatalogColumnsPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the columns' });
    await fillInForm({
      'Article number column': 'Harbour',
      'Name column': 'Harbour',
      'Price column': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the columns' }),
    );

    expect(
      await screen.findByText('Saved. The next upload reads them this way.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { articleNumberColumn: 'Harbour' } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the columns' });
    await fillInForm({
      'Article number column': 'Harbour',
      'Name column': 'Harbour',
      'Price column': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the columns' }),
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
      await screen.findByRole('button', { name: 'Save the columns' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH =
    'markets/wheels/settings/procurement/hosted-catalogs/map-catalog-columns';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideHostedCatalogsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(MapCatalogColumnsPage);
    return api;
  }
});
