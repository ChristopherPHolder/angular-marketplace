import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';
import {
  RoleCatalogSeed,
  provideRoleCatalogFakes,
} from '@marketplace/identity/role-catalog/testing';
import { WideRolesWidget } from '../wide-roles-widget/wide-roles-widget';

describe(WideRolesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountWideRoles({ options: { count: 2 } });

    await screen.findAllByText(roleMother.list(1)[0].name);
    expect(screen.queryByText(roleMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountWideRoles({ label: 'In a tab' });

    await screen.findAllByText(roleMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Wide roles' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountWideRoles({ seed: { roles: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No role is too wide');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWideRoles({ seed: { roles: [] } });

    const words = await screen.findByText('No role is too wide');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWideRoles({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWideRoles();

    expect(
      (await screen.findAllByText(roleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountWideRoles({
    seed = { roles: roleMother.list(4, { status: 'active', sensitive: true }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RoleCatalogSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRoleCatalogFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RoleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WideRolesWidget);
    return repository;
  }
});
