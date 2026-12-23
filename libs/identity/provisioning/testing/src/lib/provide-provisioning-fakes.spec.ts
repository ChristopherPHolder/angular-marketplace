import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SyncRunRepository } from '@marketplace/entities/sync-run/data-access';
import {
  SyncRunRepositoryFake,
  syncRunMother,
} from '@marketplace/entities/sync-run/testing';
import { ProvisioningStore } from '@marketplace/identity/provisioning/data-access';
import { provideProvisioningFakes } from './provide-provisioning-fakes';

describe(provideProvisioningFakes, () => {
  it('starts with a few sync runs', async () => {
    TestBed.configureTestingModule({
      providers: [provideProvisioningFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ProvisioningStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideProvisioningFakes({
          syncRuns: [syncRunMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SyncRunRepositoryFake).getSyncRuns()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideProvisioningFakes()] });
    TestBed.inject(SyncRunRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SyncRunRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
