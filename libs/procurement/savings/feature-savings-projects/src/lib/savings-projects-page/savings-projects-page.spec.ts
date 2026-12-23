import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { contractTitle } from '@marketplace/entities/contract/model';
import {
  ContractRepositoryFake,
  contractMother,
} from '@marketplace/entities/contract/testing';
import {
  SavingsSeed,
  provideSavingsFakes,
} from '@marketplace/procurement/savings/testing';
import { SavingsProjectsPage } from '../savings-projects-page/savings-projects-page';

describe(SavingsProjectsPage, () => {
  it('shows what there is', async () => {
    const contracts = contractMother.list(3, {});
    await openPage({ contracts });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Savings projects',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(contractTitle(contracts[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      contracts: [
        contractMother.build({ id: 'demo:1', title: 'Lantern' }),
        contractMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ contracts: contractMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const contracts = contractMother.list(1, {});
    await openPage({ contracts }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ContractRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(contractTitle(contracts[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = contractMother.list(2);
    await openPage(
      {
        contracts: [
          { ...first, status: 'draft' },
          { ...second, status: 'review' },
        ],
      },
      '?status=review',
    );

    expect(
      (await screen.findAllByText(contractTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(contractTitle(first))).toEqual([]);
  });

  async function openPage(seed: SavingsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSavingsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: SavingsProjectsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ContractRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
