import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyRow } from '@marketplace/entities/company/ui';
import { TerritoriesStore } from '@marketplace/quoting/territories/data-access';
import {
  CoverageGapsOptions,
  readCoverageGapsOptions,
} from '../coverage-gaps-options';

/** Companies nobody has won yet. */
@Component({
  selector: 'quoting-coverage-gaps-widget',
  imports: [CompanyRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './coverage-gaps-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((companies.hasValue() && !companies.value().items.length))`,
  },
})
export class CoverageGapsWidget {
  private readonly widget = injectWidget<CoverageGapsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TerritoriesStore);
  protected readonly options = readCoverageGapsOptions(this.widget.options);
  protected readonly companies = this.store.companies(() => ({
    sort: 'name',
    filters: { status: 'prospect' },
    pageSize: this.options.count,
  }));
}
