import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { shiftTitle } from '@marketplace/entities/shift/model';
import {
  shiftMother,
  provideShiftRepositoryFake,
  ShiftRepositoryFake,
} from '@marketplace/entities/shift/testing';
import { ShiftsPage } from './shifts-page';

describe(ShiftsPage, () => {
  it('shows what there is', async () => {
    const one = shiftMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideShiftRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ShiftRepositoryFake).setShifts([one]);
    TestBed.createComponent(ShiftsPage);

    expect(
      (await screen.findAllByText(shiftTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
