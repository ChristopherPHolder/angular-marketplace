import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Season, SeasonDraft } from '@marketplace/entities/season/model';
import {
  SeasonLoader,
  SeasonRepository,
} from '@marketplace/entities/season/data-access';
import { TicketLoader } from '@marketplace/entities/ticket/data-access';

/** One ticket for many evenings. */
@Service()
export class SeasonsStore extends KindStore<Season, SeasonDraft> {
  protected readonly domain = 'venues/seasons';
  protected readonly loader = inject(SeasonLoader);
  protected readonly repository = inject(SeasonRepository);
  readonly tickets = moreOf(TicketLoader);
  readonly ticket = oneOf(TicketLoader);
}
