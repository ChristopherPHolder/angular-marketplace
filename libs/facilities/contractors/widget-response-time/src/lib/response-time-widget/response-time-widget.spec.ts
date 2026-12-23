import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import {
  ContractorsSeed,
  provideContractorsFakes,
} from '@marketplace/facilities/contractors/testing';
import { ResponseTimeWidget } from '../response-time-widget/response-time-widget';

describe(ResponseTimeWidget, () => {
  it('names the groups and what they come to', async () => {
    mountResponseTime();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountResponseTime({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountResponseTime({
      seed: { suppliers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no contractors');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountResponseTime({ seed: { suppliers: [] } });

    const words = await screen.findByText('There are no contractors');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountResponseTime({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountResponseTime({
    seed = { suppliers: supplierMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ContractorsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideContractorsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SupplierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ResponseTimeWidget);
    return repository;
  }
});
