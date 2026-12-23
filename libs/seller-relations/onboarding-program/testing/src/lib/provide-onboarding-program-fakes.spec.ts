import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SellerRepository } from '@marketplace/entities/seller/data-access';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { OnboardingProgramStore } from '@marketplace/seller-relations/onboarding-program/data-access';
import { provideOnboardingProgramFakes } from './provide-onboarding-program-fakes';

describe(provideOnboardingProgramFakes, () => {
  it('starts with a few sellers', async () => {
    TestBed.configureTestingModule({
      providers: [provideOnboardingProgramFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(OnboardingProgramStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideOnboardingProgramFakes({
          sellers: [sellerMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SellerRepositoryFake).getSellers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideOnboardingProgramFakes()],
    });
    TestBed.inject(SellerRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SellerRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
