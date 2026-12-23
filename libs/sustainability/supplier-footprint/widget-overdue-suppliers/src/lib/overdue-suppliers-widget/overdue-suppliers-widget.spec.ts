import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import {
  SupplierFootprintSeed,
  provideSupplierFootprintFakes,
} from '@marketplace/sustainability/supplier-footprint/testing';
import { OverdueSuppliersWidget } from '../overdue-suppliers-widget/overdue-suppliers-widget';

describe(OverdueSuppliersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOverdueSuppliers({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(formMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOverdueSuppliers({ label: 'In a tab' });

    await screen.findAllByText(formMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Suppliers to chase' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOverdueSuppliers({
      seed: { forms: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every answer is in');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOverdueSuppliers({ seed: { forms: [] } });

    const words = await screen.findByText('Every answer is in');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOverdueSuppliers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOverdueSuppliers();

    expect(
      (await screen.findAllByText(formMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountOverdueSuppliers({
    seed = {
      forms: formMother.list(4, {
        status: 'open',
        closesAt: '2026-03-02T10:00:00Z',
      }),
    },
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
    const repository = TestBed.inject(FormRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OverdueSuppliersWidget);
    return repository;
  }
});
