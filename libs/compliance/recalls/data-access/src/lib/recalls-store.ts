import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Recall, RecallDraft } from '@marketplace/entities/recall/model';
import {
  RecallLoader,
  RecallRepository,
} from '@marketplace/entities/recall/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Taking unsafe things back. */
@Service()
export class RecallsStore extends KindStore<Recall, RecallDraft> {
  protected readonly domain = 'compliance/recalls';
  protected readonly loader = inject(RecallLoader);
  protected readonly repository = inject(RecallRepository);
  protected override readonly moves = ['open', 'done', 'cancelled'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
