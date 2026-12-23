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
import { repairTitle } from '@marketplace/entities/repair/model';
import {
  repairMother,
  provideRepairRepositoryFake,
  RepairRepositoryFake,
} from '@marketplace/entities/repair/testing';
import { RepairRecordPage } from './repair-record-page';

describe(RepairRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = repairMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRepairRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(RepairRepositoryFake).setRepairs([one]);
    TestBed.createComponent(RepairRecordPage);

    expect(
      (await screen.findAllByText(repairTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
