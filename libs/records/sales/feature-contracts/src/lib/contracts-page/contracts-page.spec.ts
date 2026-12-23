import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { contractTitle } from '@marketplace/entities/contract/model';
import {
  contractMother,
  provideContractRepositoryFake,
  ContractRepositoryFake,
} from '@marketplace/entities/contract/testing';
import { ContractsPage } from './contracts-page';

describe(ContractsPage, () => {
  it('shows what there is', async () => {
    const one = contractMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideContractRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ContractRepositoryFake).setContracts([one]);
    TestBed.createComponent(ContractsPage);

    expect(
      (await screen.findAllByText(contractTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
