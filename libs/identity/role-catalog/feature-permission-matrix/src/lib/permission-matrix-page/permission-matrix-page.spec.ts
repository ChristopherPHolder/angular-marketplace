import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { roleTitle } from '@marketplace/entities/role/model';
import {
  RoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';
import {
  RoleCatalogSeed,
  provideRoleCatalogFakes,
} from '@marketplace/identity/role-catalog/testing';
import { PermissionMatrixPage } from '../permission-matrix-page/permission-matrix-page';

describe(PermissionMatrixPage, () => {
  it('shows the newest', async () => {
    openPage({ roles: [roleMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          roleTitle(roleMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ roles: roleMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ roles: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(roleTitle(roleMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Platform roles/ })
      ).getAttribute('href'),
    ).toBe('/wheels/identity/role-catalog');
  });

  function openPage(seed: RoleCatalogSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRoleCatalogFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(RoleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PermissionMatrixPage);
    return fake;
  }
});
