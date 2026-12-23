import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { incidentTitle } from '@marketplace/entities/incident/model';
import {
  incidentMother,
  provideIncidentRepositoryFake,
  IncidentRepositoryFake,
} from '@marketplace/entities/incident/testing';
import { IncidentsPage } from './incidents-page';

describe(IncidentsPage, () => {
  it('shows what there is', async () => {
    const one = incidentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideIncidentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(IncidentRepositoryFake).setIncidents([one]);
    TestBed.createComponent(IncidentsPage);

    expect(
      (await screen.findAllByText(incidentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
