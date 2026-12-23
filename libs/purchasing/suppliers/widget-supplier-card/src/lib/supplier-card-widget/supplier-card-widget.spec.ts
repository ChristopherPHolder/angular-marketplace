import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { supplierTitle } from '@marketplace/entities/supplier/model';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import {
  SuppliersSeed,
  provideSuppliersFakes,
} from '@marketplace/purchasing/suppliers/testing';
import { SupplierCardWidget } from '../supplier-card-widget/supplier-card-widget';

const supplier = supplierMother.build({ id: 'demo:1', status: 'approved' });

describe(SupplierCardWidget, () => {
  it('leads to all about it', async () => {
    mountSupplierCard();

    const link = await screen.findByRole('link', { name: 'All suppliers' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/purchasing/suppliers');
  });

  it('disappears when there is nothing to show', async () => {
    mountSupplierCard({
      seed: { suppliers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No supplier is approved yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSupplierCard({ seed: { suppliers: [] } });

    const words = await screen.findByText('No supplier is approved yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSupplierCard({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountSupplierCard();

    expect(
      (await screen.findAllByText(supplierTitle(supplier))).length,
    ).toBeGreaterThan(0);
  });

  function mountSupplierCard({
    seed = { suppliers: [supplier] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SuppliersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSuppliersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(SupplierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SupplierCardWidget);
    return repository;
  }
});
