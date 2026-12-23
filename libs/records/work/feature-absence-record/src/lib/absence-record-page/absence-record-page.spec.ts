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
import { absenceTitle } from '@marketplace/entities/absence/model';
import {
  absenceMother,
  provideAbsenceRepositoryFake,
  AbsenceRepositoryFake,
} from '@marketplace/entities/absence/testing';
import { AbsenceRecordPage } from './absence-record-page';

describe(AbsenceRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = absenceMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAbsenceRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(AbsenceRepositoryFake).setAbsences([one]);
    TestBed.createComponent(AbsenceRecordPage);

    expect(
      (await screen.findAllByText(absenceTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
