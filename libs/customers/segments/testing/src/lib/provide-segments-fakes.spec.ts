import { TestBed } from '@angular/core/testing';
import { SegmentsStore } from '@marketplace/customers/segments/data-access';
import { SegmentRepository } from '@marketplace/entities/segment/data-access';
import {
  SegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';
import { provideSegmentsFakes } from './provide-segments-fakes';

describe(provideSegmentsFakes, () => {
  it('starts with a few segments', async () => {
    TestBed.configureTestingModule({ providers: [provideSegmentsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SegmentsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSegmentsFakes({
          segments: [segmentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SegmentRepositoryFake).getSegments()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSegmentsFakes()] });
    TestBed.inject(SegmentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SegmentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
