import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Guide, GuideDraft } from '@marketplace/entities/guide/model';
import {
  GuideLoader,
  GuideRepository,
} from '@marketplace/entities/guide/data-access';

/** What happens where people meet. */
@Service()
export class EventsStore extends KindStore<Guide, GuideDraft> {
  protected readonly domain = 'discovery/events';
  protected readonly loader = inject(GuideLoader);
  protected readonly repository = inject(GuideRepository);
}
