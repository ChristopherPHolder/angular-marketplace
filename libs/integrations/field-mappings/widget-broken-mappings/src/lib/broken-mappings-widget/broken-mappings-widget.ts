import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { BUSINESS_RULE_AREA_OPTIONS } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleLabel,
  BusinessRuleTitlePipe,
} from '@marketplace/entities/business-rule/ui';
import { FieldMappingsStore } from '@marketplace/integrations/field-mappings/data-access';
import {
  BrokenMappingsOptions,
  readBrokenMappingsOptions,
} from '../broken-mappings-options';

/** Mappings that were switched off because they fail. */
@Component({
  selector: 'integrations-broken-mappings-widget',
  imports: [
    BusinessRuleLabel,
    BusinessRuleTitlePipe,
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './broken-mappings-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !businessRules.value().items.length))`,
  },
})
export class BrokenMappingsWidget {
  private readonly widget = injectWidget<BrokenMappingsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FieldMappingsStore);
  protected readonly options = readBrokenMappingsOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({
    filters: { status: 'off' },
    pageSize: this.options.count,
  }));
  protected readonly areaOptions = BUSINESS_RULE_AREA_OPTIONS;
}
