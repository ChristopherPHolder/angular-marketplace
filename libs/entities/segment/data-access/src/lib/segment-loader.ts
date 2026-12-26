import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Segment } from '@marketplace/entities/segment/model';
import { SegmentRepository } from './segment-repository';

/** Loads segments for a page, and follows what is asked for. */
@Service()
export class SegmentLoader extends KindLoader<Segment> {
  protected readonly repository = inject(SegmentRepository);
}
