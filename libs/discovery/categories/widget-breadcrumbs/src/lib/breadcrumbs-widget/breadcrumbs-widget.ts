import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { BreadcrumbsBackLink } from '../breadcrumbs-back-link/breadcrumbs-back-link';
import { BreadcrumbsChips } from '../breadcrumbs-chips/breadcrumbs-chips';
import { BreadcrumbsCompact } from '../breadcrumbs-compact/breadcrumbs-compact';
import { BreadcrumbsFull } from '../breadcrumbs-full/breadcrumbs-full';
import { BreadcrumbsMenu } from '../breadcrumbs-menu/breadcrumbs-menu';
import {
  BreadcrumbsOptions,
  readBreadcrumbsOptions,
} from '../breadcrumbs-options';
import { BreadcrumbsSkeleton } from '../breadcrumbs-skeleton/breadcrumbs-skeleton';
import { BreadcrumbsStep } from '../breadcrumbs-step';

/** Where somebody is, and the way back up. */
@Component({
  selector: 'discovery-breadcrumbs-widget',
  imports: [
    BreadcrumbsBackLink,
    BreadcrumbsChips,
    BreadcrumbsCompact,
    BreadcrumbsFull,
    BreadcrumbsMenu,
    BreadcrumbsSkeleton,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './breadcrumbs-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!categoryId)` },
})
export class BreadcrumbsWidget {
  private readonly widget = injectWidget<BreadcrumbsOptions>();
  private readonly store = inject(CategoriesStore);
  private readonly market = inject(MarketStore);
  protected readonly categoryId = this.widget.context['categoryId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readBreadcrumbsOptions(this.widget.options);
  protected readonly category = this.store.one(() => this.categoryId);
  protected readonly name = computed(() => this.market.configuration().market);
  protected readonly steps = computed((): readonly BreadcrumbsStep[] => {
    const category = this.category.hasValue()
      ? this.category.value()
      : undefined;
    return category
      ? [
          {
            label: 'All categories',
            path: 'discovery/categories/category-index',
          },
          ...(category.parentId && category.parentName
            ? [
                {
                  label: category.parentName,
                  path: `discovery/categories/category/${category.parentId}`,
                },
              ]
            : []),
          {
            label: category.name,
            path: `discovery/categories/category/${category.id}`,
          },
        ]
      : [];
  });
}
