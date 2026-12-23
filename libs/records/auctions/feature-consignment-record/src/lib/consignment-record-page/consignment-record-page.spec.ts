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
import { consignmentTitle } from '@marketplace/entities/consignment/model';
import {
  consignmentMother,
  provideConsignmentRepositoryFake,
  ConsignmentRepositoryFake,
} from '@marketplace/entities/consignment/testing';
import { ConsignmentRecordPage } from './consignment-record-page';

describe(ConsignmentRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = consignmentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideConsignmentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ConsignmentRepositoryFake).setConsignments([one]);
    TestBed.createComponent(ConsignmentRecordPage);

    expect(
      (await screen.findAllByText(consignmentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
