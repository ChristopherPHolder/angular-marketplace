import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  IncidentRepositoryFake,
  incidentMother,
} from '@marketplace/entities/incident/testing';
import {
  BuildingIncidentsSeed,
  provideBuildingIncidentsFakes,
} from '@marketplace/facilities/building-incidents/testing';
import { OpenIncidentsWidget } from '../open-incidents-widget/open-incidents-widget';

describe(OpenIncidentsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOpenIncidents({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(incidentMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOpenIncidents({ label: 'In a tab' });

    await screen.findAllByText(incidentMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Open incidents' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOpenIncidents({
      seed: { incidents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('The building is safe');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOpenIncidents({ seed: { incidents: [] } });

    const words = await screen.findByText('The building is safe');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOpenIncidents({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOpenIncidents();

    expect(
      (await screen.findAllByText(incidentMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountOpenIncidents({
    seed = {
      incidents: incidentMother.list(4, {
        status: 'open',
        startedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BuildingIncidentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBuildingIncidentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(IncidentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OpenIncidentsWidget);
    return repository;
  }
});
