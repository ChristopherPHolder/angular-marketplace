import { TestBed } from '@angular/core/testing';
import { InsuranceStore } from '@marketplace/services/insurance/data-access';
import { provideInsuranceFakes } from './provide-insurance-fakes';

describe(provideInsuranceFakes, () => {
  it('knows what the running policy covers', async () => {
    TestBed.configureTestingModule({ providers: [provideInsuranceFakes()] });

    const policy = TestBed.runInInjectionContext(() =>
      TestBed.inject(InsuranceStore).policy(() => 'demo:4'),
    );

    await expect.poll(() => policy.value()?.choice.cover).toBe('Comfort');
  });
});
