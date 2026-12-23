import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { incidentTitle } from '@marketplace/entities/incident/model';
import {
  IncidentRepositoryFake,
  incidentMother,
} from '@marketplace/entities/incident/testing';
import {
  BuildingIncidentsSeed,
  provideBuildingIncidentsFakes,
} from '@marketplace/facilities/building-incidents/testing';
import { DaysSinceWidget } from '../days-since-widget/days-since-widget';

const incident = incidentMother.build({ id: 'demo:1', status: 'resolved' });

describe(DaysSinceWidget, () => {
  it('leads to all about it', async () => {
    mountDaysSince();

    const link = await screen.findByRole('link', {
      name: 'Open last incident',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/facilities/building-incidents');
  });

  it('disappears when there is nothing to show', async () => {
    mountDaysSince({ seed: { incidents: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing ever happened');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDaysSince({ seed: { incidents: [] } });

    const words = await screen.findByText('Nothing ever happened');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDaysSince({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDaysSince();

    expect(
      (await screen.findAllByText(incidentTitle(incident))).length,
    ).toBeGreaterThan(0);
  });

  function mountDaysSince({
    seed = { incidents: [incident] },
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
    TestBed.createComponent(DaysSinceWidget);
    return repository;
  }
});
