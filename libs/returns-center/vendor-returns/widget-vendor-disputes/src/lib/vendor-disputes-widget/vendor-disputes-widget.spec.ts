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
  VendorReturnsSeed,
  provideVendorReturnsFakes,
} from '@marketplace/returns-center/vendor-returns/testing';
import { VendorDisputesWidget } from '../vendor-disputes-widget/vendor-disputes-widget';

describe(VendorDisputesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountVendorDisputes({ options: { count: 2 } });

    await screen.findAllByText(supplierMother.list(1)[0].name);
    expect(screen.queryByText(supplierMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountVendorDisputes({ label: 'In a tab' });

    await screen.findAllByText(supplierMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Disputed suppliers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountVendorDisputes({
      seed: { suppliers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No disputes');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountVendorDisputes({ seed: { suppliers: [] } });

    const words = await screen.findByText('No disputes');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountVendorDisputes({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountVendorDisputes();

    expect(
      (await screen.findAllByText(supplierMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountVendorDisputes({
    seed = { suppliers: supplierMother.list(4, { status: 'paused' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: VendorReturnsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVendorReturnsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SupplierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(VendorDisputesWidget);
    return repository;
  }
});
