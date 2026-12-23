import { Component, inject } from '@angular/core';
import { SchedulesStore } from '@marketplace/commissions/schedules/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoryRow } from '@marketplace/entities/category/ui';
import {
  UnratedCategoriesOptions,
  readUnratedCategoriesOptions,
} from '../unrated-categories-options';

/** Categories that no rate applies to yet. */
@Component({
  selector: 'commissions-unrated-categories-widget',
  imports: [
    Arrangement,
    CategoryRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './unrated-categories-widget.html',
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
export class UnratedCategoriesWidget {
  private readonly widget = injectWidget<UnratedCategoriesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SchedulesStore);
  protected readonly options = readUnratedCategoriesOptions(
    this.widget.options,
  );
  protected readonly categories = this.store.categories(() => ({
    sort: '-listings',
    filters: { status: 'hidden' },
    pageSize: this.options.count,
  }));
}
