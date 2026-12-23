import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ConsignmentRepositoryFake,
  consignmentMother,
  provideConsignmentRepositoryFake,
} from '@marketplace/entities/consignment/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { ConsignmentsStore } from './consignments-store';

describe(ConsignmentsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, consignmentFake } = createStore();
    consignmentFake.setConsignments(consignmentMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(consignmentMother.build({ status: 'offered' })),
    ).toContainEqual({ value: 'accepted', label: 'Accept' });
    expect(store.steps(consignmentMother.build({ status: 'sold' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, consignmentFake } = createStore();
    const consignment = consignmentMother.build({ status: 'offered' });
    consignmentFake.setConsignments([consignment]);

    await expect(store.move(consignment, 'accepted')).resolves.toMatchObject({
      status: 'accepted',
    });

    expect(consignmentFake.getConsignments()).toMatchObject([
      { status: 'accepted' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideConsignmentRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ConsignmentsStore),
      consignmentFake: TestBed.inject(ConsignmentRepositoryFake),
    };
  }
});
