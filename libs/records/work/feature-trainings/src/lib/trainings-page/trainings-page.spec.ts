import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { trainingTitle } from '@marketplace/entities/training/model';
import {
  trainingMother,
  provideTrainingRepositoryFake,
  TrainingRepositoryFake,
} from '@marketplace/entities/training/testing';
import { TrainingsPage } from './trainings-page';

describe(TrainingsPage, () => {
  it('shows what there is', async () => {
    const one = trainingMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideTrainingRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(TrainingRepositoryFake).setTrainings([one]);
    TestBed.createComponent(TrainingsPage);

    expect(
      (await screen.findAllByText(trainingTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
