import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AppRow } from '@marketplace/entities/app/ui';
import { RuleLibraryStore } from '@marketplace/rules-engine/rule-library/data-access';
import {
  OutdatedCopiesOptions,
  readOutdatedCopiesOptions,
} from '../outdated-copies-options';

/** Templates that were paused. */
@Component({
  selector: 'rules-engine-outdated-copies-widget',
  imports: [
    AppRow,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './outdated-copies-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((apps.hasValue() && !apps.value().items.length))`,
  },
})
export class OutdatedCopiesWidget {
  private readonly widget = injectWidget<OutdatedCopiesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RuleLibraryStore);
  protected readonly options = readOutdatedCopiesOptions(this.widget.options);
  protected readonly apps = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}
