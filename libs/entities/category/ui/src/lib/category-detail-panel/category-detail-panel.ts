import { Component, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Category } from '@marketplace/entities/category/model';

import { CategoryTitlePipe } from '../category-title-pipe';

/** Everything about one category beside a list, in groups that fold. */
@Component({
  selector: 'entity-category-detail-panel',
  imports: [CategoryTitlePipe, NumberPipe, TextPipe],
  templateUrl: './category-detail-panel.html',
  styleUrl: './category-detail-panel.scss',
})
export class CategoryDetailPanel {
  readonly category = input.required<Category>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.category().id);
    this.copied.set(true);
  }
}
