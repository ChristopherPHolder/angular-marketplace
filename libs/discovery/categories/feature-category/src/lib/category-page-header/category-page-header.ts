import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Category } from '@marketplace/entities/category/model';
import { CategoryHeader } from '@marketplace/entities/category/ui';

/** What it is, with what can be done about it beside it. */
@Component({
  selector: 'discovery-category-page-header',
  imports: [CategoryHeader, Icon, MarketLink, TextPipe],
  template: `<a class="back" coreMarketLink="discovery/categories">
      <ds-icon name="arrow-left" [size]="16" />
      {{ 'Category index' | text }}
    </a>
    <div class="top">
      <entity-category-header [category]="category()" />
      <div class="actions"><ng-content /></div>
    </div>`,
  styles: `
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0 0 calc(var(--space) * 4);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .top,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .top {
      justify-content: space-between;
    }
    /* It measures itself, so it has no width of its own to give. */
    entity-category-header {
      flex: 1 1 100%;
      min-inline-size: 0;
    }
  `,
})
export class CategoryPageHeader {
  readonly category = input.required<Category>();
}
