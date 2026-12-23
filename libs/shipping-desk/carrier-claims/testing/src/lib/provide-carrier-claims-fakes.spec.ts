import { TestBed } from '@angular/core/testing';
import { ClaimRepository } from '@marketplace/entities/claim/data-access';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { provideCarrierClaimsFakes } from './provide-carrier-claims-fakes';

describe(provideCarrierClaimsFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCarrierClaimsFakes({
          claims: [claimMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ClaimRepositoryFake).getClaims()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideCarrierClaimsFakes()],
    });
    TestBed.inject(ClaimRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ClaimRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
