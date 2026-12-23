import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { IncidentRepository } from '@marketplace/entities/incident/data-access';
import {
  IncidentRepositoryFake,
  incidentMother,
} from '@marketplace/entities/incident/testing';
import { BuildingIncidentsStore } from '@marketplace/facilities/building-incidents/data-access';
import { provideBuildingIncidentsFakes } from './provide-building-incidents-fakes';

describe(provideBuildingIncidentsFakes, () => {
  it('starts with a few incidents', async () => {
    TestBed.configureTestingModule({
      providers: [provideBuildingIncidentsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(BuildingIncidentsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideBuildingIncidentsFakes({
          incidents: [incidentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(IncidentRepositoryFake).getIncidents()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideBuildingIncidentsFakes()],
    });
    TestBed.inject(IncidentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(IncidentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
