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
  PurchaseListsSeed,
  providePurchaseListsFakes,
} from '@marketplace/procurement/purchase-lists/testing';
import { MyUsualItemsWidget } from '../my-usual-items-widget/my-usual-items-widget';

describe(MyUsualItemsWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountMyUsualItems({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('The list is empty');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMyUsualItems({ seed: { items: [] } });

    const words = await screen.findByText('The list is empty');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMyUsualItems({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMyUsualItems();

    expect(
      (await screen.findAllByText(itemMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountMyUsualItems({
    seed = { items: itemMother.list(4, { status: 'approved' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PurchaseListsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePurchaseListsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MyUsualItemsWidget);
    return repository;
  }
});
