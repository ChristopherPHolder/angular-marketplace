import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { experimentTitle } from '@marketplace/entities/experiment/model';
import {
  experimentMother,
  provideExperimentRepositoryFake,
  ExperimentRepositoryFake,
} from '@marketplace/entities/experiment/testing';
import { ExperimentsPage } from './experiments-page';

describe(ExperimentsPage, () => {
  it('shows what there is', async () => {
    const one = experimentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideExperimentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ExperimentRepositoryFake).setExperiments([one]);
    TestBed.createComponent(ExperimentsPage);

    expect(
      (await screen.findAllByText(experimentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
