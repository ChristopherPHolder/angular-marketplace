import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SegmentRepository } from '@marketplace/entities/segment/data-access';
import {
  SegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';
import { AudiencesStore } from '@marketplace/personalization/audiences/data-access';
import { provideAudiencesFakes } from './provide-audiences-fakes';

describe(provideAudiencesFakes, () => {
  it('starts with a few segments', async () => {
    TestBed.configureTestingModule({
      providers: [provideAudiencesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AudiencesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAudiencesFakes({
          segments: [segmentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SegmentRepositoryFake).getSegments()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAudiencesFakes()] });
    TestBed.inject(SegmentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SegmentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
