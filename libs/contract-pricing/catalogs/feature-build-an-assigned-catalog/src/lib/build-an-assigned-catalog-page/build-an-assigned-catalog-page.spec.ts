import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideCatalogsFakes } from '@marketplace/contract-pricing/catalogs/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { BuildAnAssignedCatalogPage } from '../build-an-assigned-catalog-page/build-an-assigned-catalog-page';

describe(BuildAnAssignedCatalogPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Name: 'Harbour', 'Start from': 'All products' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Build it' }),
    );

    expect(
      await screen.findByText('The catalog is built. Assign it next.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'contract-pricing/catalogs/build-an-assigned-catalog' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Build it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Name: 'Harbour', 'Start from': 'All products' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Build it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideCatalogsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(BuildAnAssignedCatalogPage);
    return api;
  }
});
