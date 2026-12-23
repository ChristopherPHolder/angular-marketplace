import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyRow } from '@marketplace/entities/company/ui';
import { UnitsStore } from '@marketplace/organization/units/data-access';
import {
  UnitSwitcherOptions,
  readUnitSwitcherOptions,
} from '../unit-switcher-options';

/** The units of the company, to switch between. */
@Component({
  selector: 'organization-unit-switcher-widget',
  imports: [CompanyRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './unit-switcher-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((companies.hasValue() && !companies.value().items.length))`,
  },
})
export class UnitSwitcherWidget {
  private readonly widget = injectWidget<UnitSwitcherOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(UnitsStore);
  protected readonly options = readUnitSwitcherOptions(this.widget.options);
  protected readonly companies = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
