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
import { HomeSeed, provideHomeFakes } from '@marketplace/sourcing/home/testing';
import { UnansweredSuppliersWidget } from '../unanswered-suppliers-widget/unanswered-suppliers-widget';

describe(UnansweredSuppliersWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountUnansweredSuppliers({
      seed: { suppliers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every supplier has answered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnansweredSuppliers({ seed: { suppliers: [] } });

    const words = await screen.findByText('Every supplier has answered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnansweredSuppliers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnansweredSuppliers();

    expect(
      (await screen.findAllByText(supplierMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnansweredSuppliers({
    seed = { suppliers: supplierMother.list(4, { status: 'proposed' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SupplierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnansweredSuppliersWidget);
    return repository;
  }
});
