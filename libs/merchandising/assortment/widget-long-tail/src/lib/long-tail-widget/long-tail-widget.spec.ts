import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  AssortmentSeed,
  provideAssortmentFakes,
} from '@marketplace/merchandising/assortment/testing';
import { LongTailWidget } from '../long-tail-widget/long-tail-widget';

const itemsInTest = [
  itemMother.build({ id: 'demo:1', name: 'Brass hinge', completeness: 62 }),
  itemMother.build({ id: 'demo:2', name: 'Spare wheel', completeness: 48 }),
  itemMother.build({ id: 'demo:3', name: 'Fuse set', completeness: 31 }),
];

describe(LongTailWidget, () => {
  it('starts with the largest', async () => {
    mountLongTail();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Brass hinge');
  });

  it('disappears when there is nothing to show', async () => {
    mountLongTail({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No items yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLongTail({ seed: { items: [] } });

    const words = await screen.findByText('No items yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLongTail({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountLongTail({
    seed = { items: itemsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AssortmentSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAssortmentFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LongTailWidget);
    return repository;
  }
});
