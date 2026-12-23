import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  SegmentRepositoryFake,
  provideSegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { SegmentsStore } from './segments-store';

describe(SegmentsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, segmentFake } = createStore();
    segmentFake.setSegments(segmentMother.list(3));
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
      store.steps(segmentMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
    expect(store.steps(segmentMother.build({ status: 'archived' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, segmentFake } = createStore();
    const segment = segmentMother.build({ status: 'draft' });
    segmentFake.setSegments([segment]);

    await expect(store.move(segment, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(segmentFake.getSegments()).toMatchObject([{ status: 'active' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideSegmentRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SegmentsStore),
      segmentFake: TestBed.inject(SegmentRepositoryFake),
    };
  }
});
