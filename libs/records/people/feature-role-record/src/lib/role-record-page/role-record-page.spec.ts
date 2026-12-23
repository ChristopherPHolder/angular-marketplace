import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { roleTitle } from '@marketplace/entities/role/model';
import {
  roleMother,
  provideRoleRepositoryFake,
  RoleRepositoryFake,
} from '@marketplace/entities/role/testing';
import { RoleRecordPage } from './role-record-page';

describe(RoleRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = roleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRoleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(RoleRepositoryFake).setRoles([one]);
    TestBed.createComponent(RoleRecordPage);

    expect((await screen.findAllByText(roleTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
