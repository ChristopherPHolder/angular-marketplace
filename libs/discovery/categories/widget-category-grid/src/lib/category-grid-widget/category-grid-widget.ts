import { Component, computed, inject } from '@angular/core';
import { KindTile } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { CATEGORY_KIND } from '@marketplace/entities/category/model';
import { PictureCard } from '@marketplace/entities/listing/ui';
import { CategoryGridCircles } from '../category-grid-circles/category-grid-circles';
import {
  CategoryGridOptions,
  readCategoryGridOptions,
} from '../category-grid-options';

/** Categories as pictures, to start from. */
@Component({
  selector: 'discovery-category-grid-widget',
  imports: [
    Arrangement,
    CategoryGridCircles,
    Each,
    KindTile,
    Link,
    MarketLink,
    PictureCard,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './category-grid-widget.html',
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 var(--text-section) / 1.15 var(--font-heading);
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class CategoryGridWidget {
  protected readonly categoryKind = CATEGORY_KIND;
  private readonly widget = injectWidget<CategoryGridOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CategoriesStore);
  protected readonly design = this.widget.design ?? 'equal';
  protected readonly options = readCategoryGridOptions(this.widget.options);
  protected readonly categories = this.store.list(() => ({
    sort: 'position',
    filters: { status: 'visible' },
    pageSize: 100,
  }));
  protected readonly shown = computed(() => {
    const { level } = this.options;
    const all = (
      this.categories.hasValue() ? (this.categories.value()?.items ?? []) : []
    ).filter(({ parentId }) => level === 'all' || !parentId);
    const fitting = all.filter(({ listings }) => listings > 0);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
  protected readonly pictures = computed(() =>
    this.shown().map(({ id, name, picture }) => ({
      id,
      label: name,
      path: `discovery/categories/category/${id}`,
      picture,
    })),
  );
}
