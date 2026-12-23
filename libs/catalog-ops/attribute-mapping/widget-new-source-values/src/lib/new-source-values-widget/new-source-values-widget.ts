import { Component, inject } from '@angular/core';
import { AttributeMappingStore } from '@marketplace/catalog-ops/attribute-mapping/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoryRow } from '@marketplace/entities/category/ui';
import {
  NewSourceValuesOptions,
  readNewSourceValuesOptions,
} from '../new-source-values-options';

/** The newest branches with no rules yet. */
@Component({
  selector: 'catalog-ops-new-source-values-widget',
  imports: [
    Arrangement,
    CategoryRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './new-source-values-widget.html',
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
export class NewSourceValuesWidget {
  private readonly widget = injectWidget<NewSourceValuesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AttributeMappingStore);
  protected readonly options = readNewSourceValuesOptions(this.widget.options);
  protected readonly categories = this.store.categories(() => ({
    sort: '-listings',
    filters: { status: 'hidden' },
    pageSize: this.options.count,
  }));
}
