import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ProjectRow } from '@marketplace/entities/project/ui';
import { HomeStore } from '@marketplace/projects/home/data-access';
import { AtRiskOptions, readAtRiskOptions } from '../at-risk-options';

/** Paused projects that need a decision. */
@Component({
  selector: 'projects-at-risk-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ProjectRow,
    TextPipe,
  ],
  templateUrl: './at-risk-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((projects.hasValue() && !projects.value().items.length))`,
  },
})
export class AtRiskWidget {
  private readonly widget = injectWidget<AtRiskOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readAtRiskOptions(this.widget.options);
  protected readonly projects = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}
