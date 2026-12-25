import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Guide, GuideDraft } from '@marketplace/entities/guide/model';
import {
  GuideLoader,
  GuideRepository,
} from '@marketplace/entities/guide/data-access';

/** Answers without waiting. */
@Service()
export class HelpStore extends KindStore<Guide, GuideDraft> {
  protected readonly domain = 'communication/help';
  protected readonly loader = inject(GuideLoader);
  protected readonly repository = inject(GuideRepository);
}
