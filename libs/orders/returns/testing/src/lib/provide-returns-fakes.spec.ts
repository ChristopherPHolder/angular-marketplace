import { TestBed } from '@angular/core/testing';
import { ClaimRepository } from '@marketplace/entities/claim/data-access';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { ReturnsStore } from '@marketplace/orders/returns/data-access';
import { provideReturnsFakes } from './provide-returns-fakes';

describe(provideReturnsFakes, () => {
  it('starts with a few claims', async () => {
    TestBed.configureTestingModule({ providers: [provideReturnsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReturnsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReturnsFakes({ claims: [claimMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(ClaimRepositoryFake).getClaims()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideReturnsFakes()] });
    TestBed.inject(ClaimRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ClaimRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
