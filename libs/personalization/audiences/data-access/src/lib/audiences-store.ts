import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Segment, SegmentDraft } from '@marketplace/entities/segment/model';
import {
  SegmentLoader,
  SegmentRepository,
} from '@marketplace/entities/segment/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Groups of visitors with something in common. */
@Service()
export class AudiencesStore extends KindStore<Segment, SegmentDraft> {
  protected readonly domain = 'personalization/audiences';
  protected readonly loader = inject(SegmentLoader);
  protected readonly repository = inject(SegmentRepository);
  protected override readonly moves = ['active', 'paused', 'archived'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
