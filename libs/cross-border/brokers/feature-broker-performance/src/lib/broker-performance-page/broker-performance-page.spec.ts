import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  BrokersSeed,
  provideBrokersFakes,
} from '@marketplace/cross-border/brokers/testing';
import { contractTitle } from '@marketplace/entities/contract/model';
import {
  ContractRepositoryFake,
  contractMother,
} from '@marketplace/entities/contract/testing';
import { BrokerPerformancePage } from '../broker-performance-page/broker-performance-page';

describe(BrokerPerformancePage, () => {
  it('shows the newest', async () => {
    openPage({ contracts: [contractMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          contractTitle(contractMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ contracts: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(contractTitle(contractMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Customs brokers/ })
      ).getAttribute('href'),
    ).toBe('/wheels/cross-border/brokers');
  });

  function openPage(seed: BrokersSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideBrokersFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ContractRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BrokerPerformancePage);
    return fake;
  }
});
