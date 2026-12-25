import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { SegmentRepository } from '@marketplace/entities/segment/data-access';
import {
  Segment,
  SegmentDraft,
  SEGMENT_KIND,
} from '@marketplace/entities/segment/model';
import { segmentMother } from './segment.mother';

/** Keeps segments in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class SegmentRepositoryFake extends KindRepositoryFake<
  Segment,
  SegmentDraft
> {
  readonly kind = SEGMENT_KIND;
  protected readonly mother = segmentMother;
}

export function provideSegmentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SegmentRepositoryFake,
    { provide: SegmentRepository, useExisting: SegmentRepositoryFake },
  ]);
}
