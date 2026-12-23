import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CommodityCodesSeed,
  provideCommodityCodesFakes,
} from '@marketplace/cross-border/commodity-codes/testing';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import { ConfidenceWidget } from '../confidence-widget/confidence-widget';

const itemsInTest = [
  itemMother.build({ id: 'demo:1', name: 'Ceramic mug', completeness: 96 }),
  itemMother.build({ id: 'demo:2', name: 'Leather belt', completeness: 82 }),
  itemMother.build({ id: 'demo:3', name: 'Toy drone', completeness: 55 }),
];

describe(ConfidenceWidget, () => {
  it('starts with the largest', async () => {
    mountConfidence();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Ceramic mug');
  });

  it('disappears when there is nothing to show', async () => {
    mountConfidence({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No codes suggested');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountConfidence({ seed: { items: [] } });

    const words = await screen.findByText('No codes suggested');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountConfidence({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountConfidence({
    seed = { items: itemsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CommodityCodesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCommodityCodesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ConfidenceWidget);
    return repository;
  }
});
