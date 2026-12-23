import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserCard } from '@marketplace/entities/user/ui';
import { KeysAndBadgesStore } from '@marketplace/facilities/keys-and-badges/data-access';
import {
  VisitorsTodayOptions,
  readVisitorsTodayOptions,
} from '../visitors-today-options';

/** People who carry a badge now. */
@Component({
  selector: 'facilities-visitors-today-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserCard,
  ],
  templateUrl: './visitors-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class VisitorsTodayWidget {
  private readonly widget = injectWidget<VisitorsTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(KeysAndBadgesStore);
  protected readonly options = readVisitorsTodayOptions(this.widget.options);
  protected readonly users = this.store.users(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
