import { TestBed } from '@angular/core/testing';
import { InspectionStore } from '@marketplace/services/inspections/data-access';
import { provideInspectionFakes } from './provide-inspection-fakes';

describe(provideInspectionFakes, () => {
  it('knows what was found', async () => {
    TestBed.configureTestingModule({ providers: [provideInspectionFakes()] });

    const report = TestBed.runInInjectionContext(() =>
      TestBed.inject(InspectionStore).report(() => 'demo:5'),
    );

    await expect.poll(() => report.value()?.findings.length).toBe(2);
  });
});
