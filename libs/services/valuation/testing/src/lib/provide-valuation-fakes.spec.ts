import { TestBed } from '@angular/core/testing';
import { ValuationStore } from '@marketplace/services/valuation/data-access';
import { provideValuationFakes } from './provide-valuation-fakes';

describe(provideValuationFakes, () => {
  it('has something to compare with', async () => {
    TestBed.configureTestingModule({ providers: [provideValuationFakes()] });

    const similar = TestBed.runInInjectionContext(() =>
      TestBed.inject(ValuationStore).similar(() => ({ words: 'boat' })),
    );

    await expect.poll(() => similar.value()?.total).toBe(6);
  });
});
