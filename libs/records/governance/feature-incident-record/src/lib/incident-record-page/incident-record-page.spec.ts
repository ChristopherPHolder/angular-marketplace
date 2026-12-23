import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { incidentTitle } from '@marketplace/entities/incident/model';
import {
  incidentMother,
  provideIncidentRepositoryFake,
  IncidentRepositoryFake,
} from '@marketplace/entities/incident/testing';
import { IncidentRecordPage } from './incident-record-page';

describe(IncidentRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = incidentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideIncidentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(IncidentRepositoryFake).setIncidents([one]);
    TestBed.createComponent(IncidentRecordPage);

    expect(
      (await screen.findAllByText(incidentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
