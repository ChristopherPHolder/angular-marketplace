import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Segment,
  SegmentDraft,
  SEGMENT_KIND,
} from '@marketplace/entities/segment/model';

/** The segments of the current market, from our own backend. */
@Service()
export class SegmentRepository extends KindRepository<Segment, SegmentDraft> {
  readonly kind = SEGMENT_KIND;
}
