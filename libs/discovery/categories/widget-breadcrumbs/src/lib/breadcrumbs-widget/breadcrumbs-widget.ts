import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Breadcrumb } from '@marketplace/design-system/breadcrumb';
import {
  CategoriesStore,
  injectWayTo,
} from '@marketplace/discovery/categories/data-access';
import {
  BreadcrumbsOptions,
  readBreadcrumbsOptions,
} from '../breadcrumbs-options';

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
  protected readonly categoryId = this.widget.context['categoryId'];
  protected readonly options = readBreadcrumbsOptions(this.widget.options);
  protected readonly category = this.store.one(() => this.categoryId);
  protected readonly items = injectWayTo(
    computed(() =>
      this.category.hasValue() ? this.category.value() : undefined,
    ),
  );
}
