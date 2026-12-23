import { TestBed } from '@angular/core/testing';
import { Permissions } from '@marketplace/core/permissions/util';
import { Session } from '@marketplace/core/session/util';
import { SellerRepository } from '@marketplace/entities/seller/data-access';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { provideOnboardingFakes } from './provide-onboarding-fakes';

describe(provideOnboardingFakes, () => {
  it('starts with somebody who has no shop', async () => {
    TestBed.configureTestingModule({ providers: [provideOnboardingFakes()] });

    expect(TestBed.inject(Session).user()?.id).toBe('demo:1');
    await expect(
      TestBed.inject(SellerRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 404 });
  });

  it('knows the shop and the permissions of the test', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideOnboardingFakes({
          sellers: [sellerMother.build({ id: 'demo:9' })],
          permissions: ['selling.onboarding.manage'],
        }),
      ],
    });

    expect(TestBed.inject(Permissions).can('selling.onboarding.manage')).toBe(
      true,
    );
    await expect(
      TestBed.inject(SellerRepository).get('demo:9'),
    ).resolves.toMatchObject({ id: 'demo:9' });
  });
});
