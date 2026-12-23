import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { roleTitle } from '@marketplace/entities/role/model';
import {
  roleMother,
  provideRoleRepositoryFake,
  RoleRepositoryFake,
} from '@marketplace/entities/role/testing';
import { RolesPage } from './roles-page';

describe(RolesPage, () => {
  it('shows what there is', async () => {
    const one = roleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRoleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(RoleRepositoryFake).setRoles([one]);
    TestBed.createComponent(RolesPage);

    expect((await screen.findAllByText(roleTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
