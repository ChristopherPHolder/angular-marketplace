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
  RenewalsSeed,
  provideRenewalsFakes,
} from '@marketplace/quoting/renewals/testing';
import { OwnerWorkloadWidget } from '../owner-workload-widget/owner-workload-widget';

describe(OwnerWorkloadWidget, () => {
  it('names the groups and what they come to', async () => {
    mountOwnerWorkload();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountOwnerWorkload({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountOwnerWorkload({
      seed: { contracts: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no contracts');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOwnerWorkload({ seed: { contracts: [] } });

    const words = await screen.findByText('There are no contracts');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOwnerWorkload({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountOwnerWorkload({
    seed = { contracts: contractMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RenewalsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRenewalsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ContractRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OwnerWorkloadWidget);
    return repository;
  }
});
