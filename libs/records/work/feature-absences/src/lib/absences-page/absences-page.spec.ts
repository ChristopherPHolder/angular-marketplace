import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { absenceTitle } from '@marketplace/entities/absence/model';
import {
  absenceMother,
  provideAbsenceRepositoryFake,
  AbsenceRepositoryFake,
} from '@marketplace/entities/absence/testing';
import { AbsencesPage } from './absences-page';

describe(AbsencesPage, () => {
  it('shows what there is', async () => {
    const one = absenceMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAbsenceRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(AbsenceRepositoryFake).setAbsences([one]);
    TestBed.createComponent(AbsencesPage);

    expect(
      (await screen.findAllByText(absenceTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
