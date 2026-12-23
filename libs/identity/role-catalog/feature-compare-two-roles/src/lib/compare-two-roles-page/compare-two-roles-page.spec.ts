import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRoleCatalogFakes } from '@marketplace/identity/role-catalog/testing';
import { CompareTwoRolesPage } from '../compare-two-roles-page/compare-two-roles-page';

describe(CompareTwoRolesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'First role': 'Harbour', 'Second role': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare' }),
    );

    expect(
      await screen.findByText(
        'The comparison is being prepared and will reach you.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'identity/role-catalog/compare-two-roles' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'First role': 'Harbour', 'Second role': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare' }),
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
        provideRoleCatalogFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CompareTwoRolesPage);
    return api;
  }
});
