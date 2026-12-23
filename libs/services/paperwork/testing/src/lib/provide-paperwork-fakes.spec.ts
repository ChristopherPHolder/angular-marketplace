import { TestBed } from '@angular/core/testing';
import { PaperworkStore } from '@marketplace/services/paperwork/data-access';
import { providePaperworkFakes } from './provide-paperwork-fakes';

describe(providePaperworkFakes, () => {
  it('has one paper already', async () => {
    TestBed.configureTestingModule({ providers: [providePaperworkFakes()] });

    const file = TestBed.runInInjectionContext(() =>
      TestBed.inject(PaperworkStore).file(() => 'demo:8'),
    );

    await expect.poll(() => file.value()?.handedIn.length).toBe(1);
  });
});
