import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyCard } from '@marketplace/entities/company/ui';
import { CounterfeitsStore } from '@marketplace/trust-safety/counterfeits/data-access';
import {
  RightsToVerifyOptions,
  readRightsToVerifyOptions,
} from '../rights-to-verify-options';

/** Companies that claim rights we have not confirmed. */
@Component({
  selector: 'trust-safety-rights-to-verify-widget',
  imports: [
    Arrangement,
    CompanyCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './rights-to-verify-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((companies.hasValue() && !companies.value().items.length))`,
  },
})
export class RightsToVerifyWidget {
  private readonly widget = injectWidget<RightsToVerifyOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CounterfeitsStore);
  protected readonly options = readRightsToVerifyOptions(this.widget.options);
  protected readonly companies = this.store.companies(() => ({
    filters: { status: 'prospect' },
    pageSize: this.options.count,
  }));
}
