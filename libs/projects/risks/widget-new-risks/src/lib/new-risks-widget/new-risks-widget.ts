import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CaseRow } from '@marketplace/entities/case/ui';
import { RisksStore } from '@marketplace/projects/risks/data-access';
import { NewRisksOptions, readNewRisksOptions } from '../new-risks-options';

/** Risks nobody has judged yet. */
@Component({
  selector: 'projects-new-risks-widget',
  imports: [CaseRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './new-risks-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((cases.hasValue() && !cases.value().items.length))`,
  },
})
export class NewRisksWidget {
  private readonly widget = injectWidget<NewRisksOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RisksStore);
  protected readonly options = readNewRisksOptions(this.widget.options);
  protected readonly cases = this.store.list(() => ({
    sort: '-openedAt',
    filters: { status: 'new' },
    pageSize: this.options.count,
  }));
}
