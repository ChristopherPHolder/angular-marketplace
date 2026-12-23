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
import { requisitionTitle } from '@marketplace/entities/requisition/model';
import {
  requisitionMother,
  provideRequisitionRepositoryFake,
  RequisitionRepositoryFake,
} from '@marketplace/entities/requisition/testing';
import { RequisitionRecordPage } from './requisition-record-page';

describe(RequisitionRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = requisitionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRequisitionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(RequisitionRepositoryFake).setRequisitions([one]);
    TestBed.createComponent(RequisitionRecordPage);

    expect(
      (await screen.findAllByText(requisitionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
