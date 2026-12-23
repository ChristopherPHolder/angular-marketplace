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
  RolesSeed,
  provideRolesFakes,
} from '@marketplace/organization/roles/testing';
import { RolesWithoutHoldersWidget } from '../roles-without-holders-widget/roles-without-holders-widget';

describe(RolesWithoutHoldersWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountRolesWithoutHolders({
      seed: { roles: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every role has a holder');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRolesWithoutHolders({ seed: { roles: [] } });

    const words = await screen.findByText('Every role has a holder');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRolesWithoutHolders({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRolesWithoutHolders();

    expect(
      (await screen.findAllByText(roleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountRolesWithoutHolders({
    seed = { roles: roleMother.list(4, { status: 'draft' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RolesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRolesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RoleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RolesWithoutHoldersWidget);
    return repository;
  }
});
