import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ContractRepositoryFake,
  contractMother,
} from '@marketplace/entities/contract/testing';
import {
  LoansSeed,
  provideLoansFakes,
} from '@marketplace/treasury/loans/testing';
import { NextInterestWidget } from '../next-interest-widget/next-interest-widget';

describe(NextInterestWidget, () => {
  it('counts down to the next one', async () => {
    mountNextInterest();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextInterest({
      seed: { contracts: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No loan runs')).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountNextInterest({
      seed: { contracts: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No loan runs');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextInterest({ seed: { contracts: [] } });

    const words = await screen.findByText('No loan runs');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextInterest({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextInterest({
    seed = {
      contracts: [
        contractMother.build({
          id: 'demo:1',
          status: 'signed',
          endsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LoansSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLoansFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ContractRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextInterestWidget);
    return repository;
  }
});
