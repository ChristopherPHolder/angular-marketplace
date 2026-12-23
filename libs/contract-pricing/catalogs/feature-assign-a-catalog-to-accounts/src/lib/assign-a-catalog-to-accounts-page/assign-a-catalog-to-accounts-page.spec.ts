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
import { AssignACatalogToAccountsPage } from '../assign-a-catalog-to-accounts-page/assign-a-catalog-to-accounts-page';

describe(AssignACatalogToAccountsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Catalog name': 'Harbour',
      'Account names, one per line': 'Close to the water, if possible',
      From: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign it' }),
    );

    expect(
      await screen.findByText('Assigned. They see it from the start date.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'contract-pricing/catalogs/assign-a-catalog-to-accounts',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Catalog name': 'Harbour',
      'Account names, one per line': 'Close to the water, if possible',
      From: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign it' }),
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
    TestBed.createComponent(AssignACatalogToAccountsPage);
    return api;
  }
});
