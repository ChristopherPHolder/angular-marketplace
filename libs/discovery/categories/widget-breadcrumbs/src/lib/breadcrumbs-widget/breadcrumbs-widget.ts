import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  Breadcrumb,
  BreadcrumbItem,
} from '@marketplace/design-system/breadcrumb';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import {
  BreadcrumbsOptions,
  readBreadcrumbsOptions,
} from '../breadcrumbs-options';
import { BreadcrumbsStep } from '../breadcrumbs-step';

/** Where somebody is, and the way back up. */
@Component({
  selector: 'discovery-breadcrumbs-widget',
  imports: [Breadcrumb, TextPipe, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="category"
      [isMissing]="!categoryId"
      missing="Open a category to see this"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t find the way back"
      like="bar"
    >
      <ng-template>
        <ds-breadcrumb
          [label]="options.title | text"
          [moreLabel]="'Show the steps in between' | text"
          [items]="items()"
        />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class BreadcrumbsWidget {
  private readonly widget = injectWidget<BreadcrumbsOptions>();
  private readonly store = inject(CategoriesStore);
  private readonly market = inject(MarketStore);
  protected readonly categoryId = this.widget.context['categoryId'];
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
  protected readonly items = computed((): BreadcrumbItem[] =>
    this.steps().map(({ label, path }, index, all) =>
      index === all.length - 1
        ? { label }
        : { label, link: marketUrl(this.name(), path) },
    ),
  );
}
