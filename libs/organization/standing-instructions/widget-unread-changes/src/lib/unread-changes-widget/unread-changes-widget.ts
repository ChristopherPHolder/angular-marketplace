import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DocumentRow } from '@marketplace/entities/document/ui';
import { StandingInstructionsStore } from '@marketplace/organization/standing-instructions/data-access';
import {
  UnreadChangesOptions,
  readUnreadChangesOptions,
} from '../unread-changes-options';

/** Instructions that were updated and may be new to you. */
@Component({
  selector: 'organization-unread-changes-widget',
  imports: [DocumentRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './unread-changes-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((documents.hasValue() && !documents.value().items.length))`,
  },
})
export class UnreadChangesWidget {
  private readonly widget = injectWidget<UnreadChangesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(StandingInstructionsStore);
  protected readonly options = readUnreadChangesOptions(this.widget.options);
  protected readonly documents = this.store.documents(() => ({
    sort: '-updatedAt',
    filters: { status: 'final' },
    pageSize: this.options.count,
  }));
}
