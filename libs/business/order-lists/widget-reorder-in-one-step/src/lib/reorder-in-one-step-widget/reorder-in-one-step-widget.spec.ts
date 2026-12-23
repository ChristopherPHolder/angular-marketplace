import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  OrderListsSeed,
  provideOrderListsFakes,
} from '@marketplace/business/order-lists/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import { ReorderInOneStepWidget } from '../reorder-in-one-step-widget/reorder-in-one-step-widget';

describe(ReorderInOneStepWidget, () => {
  it('says about each what there is to say', async () => {
    mountReorderInOneStep();

    await userEvent.click(
      await screen.findByRole('radio', { name: /^Workshop restock/ }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('radio')
          .map(
            (one) =>
              one.getAttribute('aria-checked') ??
              String((one as HTMLInputElement).checked),
          )
          .filter((is) => is === 'true'),
      )
      .toHaveLength(1);
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });

  it('disappears when there is nothing to show', async () => {
    mountReorderInOneStep({
      seed: { collections: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no order lists yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountReorderInOneStep({ seed: { collections: [] } });

    const words = await screen.findByText('There are no order lists yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountReorderInOneStep({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountReorderInOneStep();

    expect(
      (await screen.findAllByText('Office basics', { exact: false })).length,
    ).toBeGreaterThan(0);
  });

  function mountReorderInOneStep({
    seed = {
      collections: [
        collectionMother.build({ id: 'demo:1', name: 'Office basics' }),
        collectionMother.build({ id: 'demo:2', name: 'Workshop restock' }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: OrderListsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideOrderListsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CollectionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ReorderInOneStepWidget);
    return repository;
  }
});
