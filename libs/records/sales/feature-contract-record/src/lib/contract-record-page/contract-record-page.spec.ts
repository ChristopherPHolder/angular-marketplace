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
import { contractTitle } from '@marketplace/entities/contract/model';
import {
  contractMother,
  provideContractRepositoryFake,
  ContractRepositoryFake,
} from '@marketplace/entities/contract/testing';
import { ContractRecordPage } from './contract-record-page';

describe(ContractRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = contractMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideContractRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ContractRepositoryFake).setContracts([one]);
    TestBed.createComponent(ContractRecordPage);

    expect(
      (await screen.findAllByText(contractTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
