import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Guide, GuideDraft } from '@marketplace/entities/guide/model';
import {
  GuideLoader,
  GuideRepository,
} from '@marketplace/entities/guide/data-access';

/** Advice that helps people choose. */
@Service()
export class GuidesStore extends KindStore<Guide, GuideDraft> {
  protected readonly domain = 'discovery/guides';
  protected readonly loader = inject(GuideLoader);
  protected readonly repository = inject(GuideRepository);
}
