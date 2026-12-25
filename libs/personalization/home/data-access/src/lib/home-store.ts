import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Segment, SegmentDraft } from '@marketplace/entities/segment/model';
import {
  SegmentLoader,
  SegmentRepository,
} from '@marketplace/entities/segment/data-access';
import { ExperimentLoader } from '@marketplace/entities/experiment/data-access';

/** Places where content differs by visitor. */
@Service()
export class HomeStore extends KindStore<Segment, SegmentDraft> {
  protected readonly domain = 'personalization/home';
  protected readonly loader = inject(SegmentLoader);
  protected readonly repository = inject(SegmentRepository);
  protected override readonly moves = ['active', 'paused', 'archived'] as const;
  readonly experiments = moreOf(ExperimentLoader);
  readonly experiment = oneOf(ExperimentLoader);
}
