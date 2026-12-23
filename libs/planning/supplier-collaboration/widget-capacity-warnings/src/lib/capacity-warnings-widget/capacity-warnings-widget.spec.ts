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
  SupplierCollaborationSeed,
  provideSupplierCollaborationFakes,
} from '@marketplace/planning/supplier-collaboration/testing';
import { CapacityWarningsWidget } from '../capacity-warnings-widget/capacity-warnings-widget';

describe(CapacityWarningsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCapacityWarnings({ options: { count: 2 } });

    await screen.findAllByText(supplierMother.list(1)[0].name);
    expect(screen.queryByText(supplierMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountCapacityWarnings({ label: 'In a tab' });

    await screen.findAllByText(supplierMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Capacity warnings' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCapacityWarnings({
      seed: { suppliers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No supplier warns');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCapacityWarnings({ seed: { suppliers: [] } });

    const words = await screen.findByText('No supplier warns');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCapacityWarnings({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCapacityWarnings();

    expect(
      (await screen.findAllByText(supplierMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCapacityWarnings({
    seed = { suppliers: supplierMother.list(4, { status: 'paused' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SupplierCollaborationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupplierCollaborationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SupplierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CapacityWarningsWidget);
    return repository;
  }
});
