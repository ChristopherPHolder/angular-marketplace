import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { consignmentTitle } from '@marketplace/entities/consignment/model';
import {
  consignmentMother,
  provideConsignmentRepositoryFake,
  ConsignmentRepositoryFake,
} from '@marketplace/entities/consignment/testing';
import { ConsignmentsPage } from './consignments-page';

describe(ConsignmentsPage, () => {
  it('shows what there is', async () => {
    const one = consignmentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideConsignmentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ConsignmentRepositoryFake).setConsignments([one]);
    TestBed.createComponent(ConsignmentsPage);

    expect(
      (await screen.findAllByText(consignmentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
