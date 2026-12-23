import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SourceConnectionCard } from '@marketplace/entities/source-connection/ui';
import { ImportsStore } from '@marketplace/studio/imports/data-access';
import {
  ImportStatusOptions,
  readImportStatusOptions,
} from '../import-status-options';

/** When each source last brought things in. */
@Component({
  selector: 'studio-import-status-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SourceConnectionCard,
    TextPipe,
  ],
  templateUrl: './import-status-widget.html',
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
export class ImportStatusWidget {
  private readonly widget = injectWidget<ImportStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ImportsStore);
  protected readonly options = readImportStatusOptions(this.widget.options);
  protected readonly sourceConnections = this.store.list(() => ({
    sort: '-lastRunAt',
    pageSize: this.options.count,
  }));
}
