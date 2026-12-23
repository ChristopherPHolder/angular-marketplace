import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  contractMother,
  provideContractsFakes,
} from '@marketplace/purchase/contracts/testing';
import { MyContract } from '@marketplace/purchase/contracts/util';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ContractStatusWidget } from './contract-status-widget';

const PATH = 'markets/wheels/areas/purchase/contracts/demo:7';

describe(ContractStatusWidget, () => {
  it('leads to what somebody still has to sign', async () => {
    mountContractStatus();

    const link = await screen.findByRole('link', { name: 'Read and sign it' });
    expect(link.getAttribute('href')).toBe('/wheels/purchase/contracts/demo:7');
    expect(screen.getByText('City bike')).toBeInstanceOf(HTMLElement);
  });

  it('keeps it at hand afterwards', async () => {
    mountContractStatus({ contracts: [contractMother.signed()] });

    expect(
      await screen.findByRole('link', { name: 'Read the contract' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('is about the order on the page', async () => {
    mountContractStatus({
      contracts: [
        contractMother.build({ id: 'demo:8' }),
        contractMother.build({
          items: [{ ...contractMother.build().items[0], name: 'Cargo bike' }],
        }),
      ],
      context: { orderId: 'demo:7' },
    });

    expect(await screen.findByText('Cargo bike')).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to sign', async () => {
    mountContractStatus({ contracts: [] });

    const words = await screen.findByText('You have no contracts yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountContractStatus({ contracts: [], options: { whenEmpty: 'say' } });

    const words = await screen.findByText('You have no contracts yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const api = mountContractStatus();
    api.fail('GET', PATH, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(PATH, contractMother.build());
    await userEvent.click(again);

    expect(await screen.findByText('City bike')).toBeInstanceOf(HTMLElement);
  });

  function mountContractStatus({
    contracts = [contractMother.build()],
    ...placed
  }: Partial<PlacedWidget> & {
    readonly contracts?: readonly MyContract[];
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideContractsFakes(contracts),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ContractStatusWidget);
    return TestBed.inject(ApiClientFake);
  }
});
