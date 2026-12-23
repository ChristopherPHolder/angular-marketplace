import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SourceConnectionCard } from '@marketplace/entities/source-connection/ui';
import { SourcesStore } from '@marketplace/studio/sources/data-access';
import {
  SourceHealthOptions,
  readSourceHealthOptions,
} from '../source-health-options';

/** Whether the sources of the market answer. */
@Component({
  selector: 'studio-source-health-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SourceConnectionCard,
    TextPipe,
  ],
  templateUrl: './source-health-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sourceConnections.hasValue() && !sourceConnections.value().items.length))`,
  },
})
export class SourceHealthWidget {
  private readonly widget = injectWidget<SourceHealthOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SourcesStore);
  protected readonly options = readSourceHealthOptions(this.widget.options);
  protected readonly sourceConnections = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
