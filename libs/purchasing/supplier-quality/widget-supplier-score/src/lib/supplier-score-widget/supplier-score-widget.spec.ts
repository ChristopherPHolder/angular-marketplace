import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import {
  SupplierQualitySeed,
  provideSupplierQualityFakes,
} from '@marketplace/purchasing/supplier-quality/testing';
import { SupplierScoreWidget } from '../supplier-score-widget/supplier-score-widget';

const suppliersInTest = [
  supplierMother.build({
    id: 'demo:1',
    name: 'Alderway Wholesale',
    onTime: 98,
  }),
  supplierMother.build({ id: 'demo:2', name: 'Brightwater Parts', onTime: 91 }),
  supplierMother.build({
    id: 'demo:3',
    name: 'Cinderford Textiles',
    onTime: 77,
  }),
];

describe(SupplierScoreWidget, () => {
  it('starts with the largest', async () => {
    mountSupplierScore();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Alderway Wholesale');
  });

  it('disappears when there is nothing to show', async () => {
    mountSupplierScore({
      seed: { suppliers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No supplier has delivered yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSupplierScore({ seed: { suppliers: [] } });

    const words = await screen.findByText('No supplier has delivered yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSupplierScore({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSupplierScore({
    seed = { suppliers: suppliersInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SupplierQualitySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupplierQualityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(SupplierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SupplierScoreWidget);
    return repository;
  }
});
