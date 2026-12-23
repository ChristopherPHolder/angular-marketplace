import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { repairTitle } from '@marketplace/entities/repair/model';
import {
  repairMother,
  provideRepairRepositoryFake,
  RepairRepositoryFake,
} from '@marketplace/entities/repair/testing';
import { RepairsPage } from './repairs-page';

describe(RepairsPage, () => {
  it('shows what there is', async () => {
    const one = repairMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRepairRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(RepairRepositoryFake).setRepairs([one]);
    TestBed.createComponent(RepairsPage);

    expect(
      (await screen.findAllByText(repairTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
