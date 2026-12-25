import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Till, TillDraft } from '@marketplace/entities/till/model';
import {
  TillLoader,
  TillRepository,
} from '@marketplace/entities/till/data-access';
import { DirectoryStore } from '@marketplace/stores/directory/data-access';

/** The cash drawers. */
@Service()
export class TillsStore extends KindStore<Till, TillDraft> {
  protected readonly domain = 'stores/tills';
  protected readonly loader = inject(TillLoader);
  protected readonly repository = inject(TillRepository);
  protected override readonly moves = ['open', 'closed'] as const;
  protected override readonly leavesTracesIn = [inject(DirectoryStore)];
}
