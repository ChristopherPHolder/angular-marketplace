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
import { shiftTitle } from '@marketplace/entities/shift/model';
import {
  shiftMother,
  provideShiftRepositoryFake,
  ShiftRepositoryFake,
} from '@marketplace/entities/shift/testing';
import { ShiftRecordPage } from './shift-record-page';

describe(ShiftRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = shiftMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideShiftRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ShiftRepositoryFake).setShifts([one]);
    TestBed.createComponent(ShiftRecordPage);

    expect(
      (await screen.findAllByText(shiftTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
