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
import { HighestImpactWidget } from '../highest-impact-widget/highest-impact-widget';

describe(HighestImpactWidget, () => {
  it('shows no more than the market wants', async () => {
    mountHighestImpact({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(supplierMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountHighestImpact({ label: 'In a tab' });

    await screen.findAllByText(supplierMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Suppliers to look at first' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountHighestImpact({
      seed: { suppliers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no suppliers');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountHighestImpact({ seed: { suppliers: [] } });

    const words = await screen.findByText('There are no suppliers');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountHighestImpact({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountHighestImpact();

    expect(
      (await screen.findAllByText(supplierMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountHighestImpact({
    seed = { suppliers: supplierMother.list(4, { deliveryDays: 7 }) },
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
    TestBed.createComponent(HighestImpactWidget);
    return repository;
  }
});
