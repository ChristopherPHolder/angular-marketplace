import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { contractMother } from '@marketplace/purchase/contracts/testing';
import { MyContract } from '@marketplace/purchase/contracts/util';
import { screen } from '@testing-library/dom';
import { ContractState } from './contract-state';

const byAda = {
  side: 'buyer',
  name: 'Ada Buyer',
  place: 'Eastmere',
  signedAt: '2026-03-10T12:00:00Z',
} as const;

describe(ContractState, () => {
  it('says who has signed and who hasn’t', async () => {
    mountState({ side: 'buyer' });

    expect((await itemOf('Harbour Bikes'))?.textContent).toContain(
      'Signed on Mar 9, 2026',
    );
    expect((await itemOf('You'))?.textContent).toContain('Not signed yet');
  });

  it('names whoever it waits for', async () => {
    mountState({ side: 'seller' });

    expect(
      await screen.findByText('You have signed. Now Ada Buyer has to.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('is done with both names', async () => {
    const { signatures } = contractMother.build();
    mountState({ signatures: [...signatures, byAda] });

    expect(await screen.findByText(/^Both of you have signed/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText('Not signed yet')).toBeNull();
  });
});

const itemOf = async (name: string) =>
  (await screen.findByText(name)).closest('li');

function mountState(changes: Partial<MyContract>) {
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'wheels', language: 'en' })],
  });
  const contract = contractMother.build(changes);
  TestBed.createComponent(ContractState, {
    bindings: [inputBinding('contract', () => contract)],
  });
}
