import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  IncidentRepositoryFake,
  incidentMother,
  provideIncidentRepositoryFake,
} from '@marketplace/entities/incident/testing';
import { provideMetricRepositoryFake } from '@marketplace/entities/metric/testing';
import { MonitoringStore } from './monitoring-store';

describe(MonitoringStore, () => {
  it('lists again after something was removed', async () => {
    const { store, incidentFake } = createStore();
    incidentFake.setIncidents(incidentMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(incidentMother.build({ status: 'open' })),
    ).toContainEqual({ value: 'working', label: 'Start work' });
    expect(store.steps(incidentMother.build({ status: 'resolved' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, incidentFake } = createStore();
    const incident = incidentMother.build({ status: 'open' });
    incidentFake.setIncidents([incident]);

    await expect(store.move(incident, 'working')).resolves.toMatchObject({
      status: 'working',
    });

    expect(incidentFake.getIncidents()).toMatchObject([{ status: 'working' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('silence-an-alert', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'integrations/monitoring/silence-an-alert',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/integrations/monitoring/create-an-alert';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('create-an-alert'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('create-an-alert', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideIncidentRepositoryFake(),
        provideMetricRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(MonitoringStore),
      api: TestBed.inject(ApiClientFake),
      incidentFake: TestBed.inject(IncidentRepositoryFake),
    };
  }
});
