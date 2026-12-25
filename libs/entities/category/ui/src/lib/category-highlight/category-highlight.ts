import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Category } from '@marketplace/entities/category/model';

/** What people look for in a category. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-category-highlight',
  imports: [Icon, NumberPipe, TextPipe],
  templateUrl: './category-highlight.html',
})
export class CategoryHighlight {
  readonly category = input.required<Category>();
}
