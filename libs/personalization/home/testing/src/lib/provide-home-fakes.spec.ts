import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SegmentRepository } from '@marketplace/entities/segment/data-access';
import {
  SegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';
import { HomeStore } from '@marketplace/personalization/home/data-access';
import { provideHomeFakes } from './provide-home-fakes';

describe(provideHomeFakes, () => {
  it('starts with a few segments', async () => {
    TestBed.configureTestingModule({
      providers: [provideHomeFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(HomeStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes({ segments: [segmentMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(SegmentRepositoryFake).getSegments()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideHomeFakes()] });
    TestBed.inject(SegmentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SegmentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
