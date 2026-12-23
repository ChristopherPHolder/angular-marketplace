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
  DropshipSeed,
  provideDropshipFakes,
} from '@marketplace/fulfilment/dropship/testing';
import { SupplierDelayWidget } from '../supplier-delay-widget/supplier-delay-widget';

const suppliersInTest = [
  supplierMother.build({
    id: 'demo:1',
    name: 'Far East Goods',
    deliveryDays: 24,
  }),
  supplierMother.build({ id: 'demo:2', name: 'Alpine Works', deliveryDays: 9 }),
  supplierMother.build({ id: 'demo:3', name: 'Local Craft', deliveryDays: 3 }),
];

describe(SupplierDelayWidget, () => {
  it('starts with the largest', async () => {
    mountSupplierDelay();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Far East Goods');
  });

  it('disappears when there is nothing to show', async () => {
    mountSupplierDelay({
      seed: { suppliers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No suppliers yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSupplierDelay({ seed: { suppliers: [] } });

    const words = await screen.findByText('No suppliers yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSupplierDelay({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSupplierDelay({
    seed = { suppliers: suppliersInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DropshipSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDropshipFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SupplierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SupplierDelayWidget);
    return repository;
  }
});
