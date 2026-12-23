import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReportCard } from '@marketplace/entities/report/ui';
import { HomeStore } from '@marketplace/reporting/home/data-access';
import {
  FavouriteReportsOptions,
  readFavouriteReportsOptions,
} from '../favourite-reports-options';

/** The reports that are run most lately. */
@Component({
  selector: 'reporting-favourite-reports-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ReportCard,
    TextPipe,
  ],
  templateUrl: './favourite-reports-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((reports.hasValue() && !reports.value().items.length))`,
  },
})
export class FavouriteReportsWidget {
  private readonly widget = injectWidget<FavouriteReportsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readFavouriteReportsOptions(this.widget.options);
  protected readonly reports = this.store.list(() => ({
    sort: '-lastRunAt',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
