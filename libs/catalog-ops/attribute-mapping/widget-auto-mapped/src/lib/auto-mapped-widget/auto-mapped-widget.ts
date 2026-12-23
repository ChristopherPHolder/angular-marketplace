import { Component, inject } from '@angular/core';
import { AttributeMappingStore } from '@marketplace/catalog-ops/attribute-mapping/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import {
  AutoMappedOptions,
  readAutoMappedOptions,
} from '../auto-mapped-options';

/** The rules doing the most work. */
@Component({
  selector: 'catalog-ops-auto-mapped-widget',
  imports: [BusinessRuleRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './auto-mapped-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !businessRules.value().items.length))`,
  },
})
export class AutoMappedWidget {
  private readonly widget = injectWidget<AutoMappedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AttributeMappingStore);
  protected readonly options = readAutoMappedOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({
    sort: '-matches',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
