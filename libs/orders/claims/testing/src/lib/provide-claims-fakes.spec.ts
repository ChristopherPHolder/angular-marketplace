import { TestBed } from '@angular/core/testing';
import { ClaimRepository } from '@marketplace/entities/claim/data-access';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { ClaimsStore } from '@marketplace/orders/claims/data-access';
import { provideClaimsFakes } from './provide-claims-fakes';

describe(provideClaimsFakes, () => {
  it('starts with a few claims', async () => {
    TestBed.configureTestingModule({ providers: [provideClaimsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ClaimsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideClaimsFakes({ claims: [claimMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(ClaimRepositoryFake).getClaims()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideClaimsFakes()] });
    TestBed.inject(ClaimRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ClaimRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
