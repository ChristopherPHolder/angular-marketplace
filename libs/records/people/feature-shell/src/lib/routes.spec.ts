import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { userTitle } from '@marketplace/entities/user/model';
import {
  userMother,
  provideUserRepositoryFake,
  UserRepositoryFake,
} from '@marketplace/entities/user/testing';
import { addressTitle } from '@marketplace/entities/address/model';
import {
  addressMother,
  provideAddressRepositoryFake,
  AddressRepositoryFake,
} from '@marketplace/entities/address/testing';
import { sellerTitle } from '@marketplace/entities/seller/model';
import {
  sellerMother,
  provideSellerRepositoryFake,
  SellerRepositoryFake,
} from '@marketplace/entities/seller/testing';
import { companyTitle } from '@marketplace/entities/company/model';
import {
  companyMother,
  provideCompanyRepositoryFake,
  CompanyRepositoryFake,
} from '@marketplace/entities/company/testing';
import { clientTitle } from '@marketplace/entities/client/model';
import {
  clientMother,
  provideClientRepositoryFake,
  ClientRepositoryFake,
} from '@marketplace/entities/client/testing';
import { partnerTitle } from '@marketplace/entities/partner/model';
import {
  partnerMother,
  providePartnerRepositoryFake,
  PartnerRepositoryFake,
} from '@marketplace/entities/partner/testing';
import { roleTitle } from '@marketplace/entities/role/model';
import {
  roleMother,
  provideRoleRepositoryFake,
  RoleRepositoryFake,
} from '@marketplace/entities/role/testing';
import { routes } from './routes';

describe('routes of records/people', () => {
  it('list users and open one of them', async () => {
    const one = userMother.build();
    const harness = await openMarket(provideUserRepositoryFake());
    TestBed.inject(UserRepositoryFake).setUsers([one]);

    await harness.navigateByUrl('/users');
    expect((await screen.findAllByText(userTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/users/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: userTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list addresses and open one of them', async () => {
    const one = addressMother.build();
    const harness = await openMarket(provideAddressRepositoryFake());
    TestBed.inject(AddressRepositoryFake).setAddresses([one]);

    await harness.navigateByUrl('/addresses');
    expect(
      (await screen.findAllByText(addressTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/addresses/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: addressTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list sellers and open one of them', async () => {
    const one = sellerMother.build();
    const harness = await openMarket(provideSellerRepositoryFake());
    TestBed.inject(SellerRepositoryFake).setSellers([one]);

    await harness.navigateByUrl('/sellers');
    expect(
      (await screen.findAllByText(sellerTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/sellers/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: sellerTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list companies and open one of them', async () => {
    const one = companyMother.build();
    const harness = await openMarket(provideCompanyRepositoryFake());
    TestBed.inject(CompanyRepositoryFake).setCompanies([one]);

    await harness.navigateByUrl('/companies');
    expect(
      (await screen.findAllByText(companyTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/companies/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: companyTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list clients and open one of them', async () => {
    const one = clientMother.build();
    const harness = await openMarket(provideClientRepositoryFake());
    TestBed.inject(ClientRepositoryFake).setClients([one]);

    await harness.navigateByUrl('/clients');
    expect(
      (await screen.findAllByText(clientTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/clients/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: clientTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list partners and open one of them', async () => {
    const one = partnerMother.build();
    const harness = await openMarket(providePartnerRepositoryFake());
    TestBed.inject(PartnerRepositoryFake).setPartners([one]);

    await harness.navigateByUrl('/partners');
    expect(
      (await screen.findAllByText(partnerTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/partners/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: partnerTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list roles and open one of them', async () => {
    const one = roleMother.build();
    const harness = await openMarket(provideRoleRepositoryFake());
    TestBed.inject(RoleRepositoryFake).setRoles([one]);

    await harness.navigateByUrl('/roles');
    expect((await screen.findAllByText(roleTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/roles/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: roleTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake('records.people.view', 'records.people.manage'),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
