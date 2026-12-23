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
  SupplierFootprintSeed,
  provideSupplierFootprintFakes,
} from '@marketplace/sustainability/supplier-footprint/testing';
import { ImprovedWidget } from '../improved-widget/improved-widget';

describe(ImprovedWidget, () => {
  it('adds up what counts', async () => {
    mountImproved();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountImproved({ seed: { suppliers: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no suppliers');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountImproved({ seed: { suppliers: [] } });

    const words = await screen.findByText('There are no suppliers');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountImproved({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountImproved({
    seed = { suppliers: supplierMother.list(4, { status: 'approved' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SupplierFootprintSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupplierFootprintFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SupplierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ImprovedWidget);
    return repository;
  }
});
