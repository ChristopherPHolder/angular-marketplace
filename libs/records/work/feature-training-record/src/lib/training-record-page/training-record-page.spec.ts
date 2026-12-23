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
import { trainingTitle } from '@marketplace/entities/training/model';
import {
  trainingMother,
  provideTrainingRepositoryFake,
  TrainingRepositoryFake,
} from '@marketplace/entities/training/testing';
import { TrainingRecordPage } from './training-record-page';

describe(TrainingRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = trainingMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideTrainingRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(TrainingRepositoryFake).setTrainings([one]);
    TestBed.createComponent(TrainingRecordPage);

    expect(
      (await screen.findAllByText(trainingTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
