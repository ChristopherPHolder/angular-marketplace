import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { IncidentRepository } from '@marketplace/entities/incident/data-access';
import {
  IncidentRepositoryFake,
  incidentMother,
} from '@marketplace/entities/incident/testing';
import { MonitoringStore } from '@marketplace/integrations/monitoring/data-access';
import { provideMonitoringFakes } from './provide-monitoring-fakes';

describe(provideMonitoringFakes, () => {
  it('starts with a few incidents', async () => {
    TestBed.configureTestingModule({
      providers: [provideMonitoringFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(MonitoringStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideMonitoringFakes({
          incidents: [incidentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(IncidentRepositoryFake).getIncidents()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideMonitoringFakes()] });
    TestBed.inject(IncidentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(IncidentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
