import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyRow } from '@marketplace/entities/company/ui';
import { TerritoriesStore } from '@marketplace/quoting/territories/data-access';
import {
  MyTerritoryOptions,
  readMyTerritoryOptions,
} from '../my-territory-options';

/** The companies somebody looks after. */
@Component({
  selector: 'quoting-my-territory-widget',
  imports: [
    Arrangement,
    CompanyRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './my-territory-widget.html',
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
export class MyTerritoryWidget {
  private readonly widget = injectWidget<MyTerritoryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TerritoriesStore);
  private readonly session = inject(Session);
  protected readonly options = readMyTerritoryOptions(this.widget.options);
  protected readonly companies = this.store.companies(() => ({
    sort: 'name',
    filters: { status: 'active', managerId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}
