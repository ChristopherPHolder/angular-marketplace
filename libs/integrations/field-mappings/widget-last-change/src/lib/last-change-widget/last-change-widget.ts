import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BusinessRuleCard } from '@marketplace/entities/business-rule/ui';
import { FieldMappingsStore } from '@marketplace/integrations/field-mappings/data-access';
import {
  LastChangeOptions,
  readLastChangeOptions,
} from '../last-change-options';

/** The mappings changed most recently. */
@Component({
  selector: 'integrations-last-change-widget',
  imports: [
    Arrangement,
    BusinessRuleCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './last-change-widget.html',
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
export class LastChangeWidget {
  private readonly widget = injectWidget<LastChangeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FieldMappingsStore);
  protected readonly options = readLastChangeOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({
    sort: '-validFrom',
    pageSize: this.options.count,
  }));
}
