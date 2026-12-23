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
import { experimentTitle } from '@marketplace/entities/experiment/model';
import {
  experimentMother,
  provideExperimentRepositoryFake,
  ExperimentRepositoryFake,
} from '@marketplace/entities/experiment/testing';
import { ExperimentRecordPage } from './experiment-record-page';

describe(ExperimentRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = experimentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideExperimentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ExperimentRepositoryFake).setExperiments([one]);
    TestBed.createComponent(ExperimentRecordPage);

    expect(
      (await screen.findAllByText(experimentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
