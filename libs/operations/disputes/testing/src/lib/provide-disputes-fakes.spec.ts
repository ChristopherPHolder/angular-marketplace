import { TestBed } from '@angular/core/testing';
import { ApiClient } from '@marketplace/core/api/util';
import { ClaimRepository } from '@marketplace/entities/claim/data-access';
import { claimMother } from '@marketplace/entities/claim/testing';
import { provideDisputesFakes } from './provide-disputes-fakes';

describe(provideDisputesFakes, () => {
  it('decides like the server does', async () => {
    const claim = claimMother.build({ id: 'demo:1', status: 'escalated' });
    TestBed.configureTestingModule({
      providers: [provideDisputesFakes({ claims: [claim] })],
    });

    await TestBed.inject(ApiClient).post(
      'markets/wheels/areas/operations/disputes/decisions/demo%3A1',
      { outcome: 'buyer', words: 'All of it.' },
    );

    await expect(
      TestBed.inject(ClaimRepository).get('demo:1'),
    ).resolves.toMatchObject({ status: 'decided', decision: 'All of it.' });
  });
});
