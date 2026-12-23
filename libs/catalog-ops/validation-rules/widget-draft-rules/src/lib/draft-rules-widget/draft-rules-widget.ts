import { Component, inject } from '@angular/core';
import { ValidationRulesStore } from '@marketplace/catalog-ops/validation-rules/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import {
  DraftRulesOptions,
  readDraftRulesOptions,
} from '../draft-rules-options';

/** Rules not yet switched on. */
@Component({
  selector: 'catalog-ops-draft-rules-widget',
  imports: [
    Arrangement,
    BusinessRuleRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './draft-rules-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !businessRules.value().items.length))`,
  },
})
export class DraftRulesWidget {
  private readonly widget = injectWidget<DraftRulesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ValidationRulesStore);
  protected readonly options = readDraftRulesOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
