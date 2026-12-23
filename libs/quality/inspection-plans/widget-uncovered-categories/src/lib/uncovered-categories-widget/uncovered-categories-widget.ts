import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoryRow } from '@marketplace/entities/category/ui';
import { InspectionPlansStore } from '@marketplace/quality/inspection-plans/data-access';
import {
  UncoveredCategoriesOptions,
  readUncoveredCategoriesOptions,
} from '../uncovered-categories-options';

/** Hidden categories without a plan. */
@Component({
  selector: 'quality-uncovered-categories-widget',
  imports: [
    Arrangement,
    CategoryRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './uncovered-categories-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !categories.value().items.length))`,
  },
})
export class UncoveredCategoriesWidget {
  private readonly widget = injectWidget<UncoveredCategoriesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(InspectionPlansStore);
  protected readonly options = readUncoveredCategoriesOptions(
    this.widget.options,
  );
  protected readonly categories = this.store.categories(() => ({
    sort: 'position',
    filters: { status: 'hidden' },
    pageSize: this.options.count,
  }));
}
