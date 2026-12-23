import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { requisitionTitle } from '@marketplace/entities/requisition/model';
import {
  requisitionMother,
  provideRequisitionRepositoryFake,
  RequisitionRepositoryFake,
} from '@marketplace/entities/requisition/testing';
import { RequisitionsPage } from './requisitions-page';

describe(RequisitionsPage, () => {
  it('shows what there is', async () => {
    const one = requisitionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRequisitionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(RequisitionRepositoryFake).setRequisitions([one]);
    TestBed.createComponent(RequisitionsPage);

    expect(
      (await screen.findAllByText(requisitionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
