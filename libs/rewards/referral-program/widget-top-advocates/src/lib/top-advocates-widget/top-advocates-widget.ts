import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserCard } from '@marketplace/entities/user/ui';
import { ReferralProgramStore } from '@marketplace/rewards/referral-program/data-access';
import {
  TopAdvocatesOptions,
  readTopAdvocatesOptions,
} from '../top-advocates-options';

/** Members who bring others along. */
@Component({
  selector: 'rewards-top-advocates-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserCard,
  ],
  templateUrl: './top-advocates-widget.html',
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
export class TopAdvocatesWidget {
  private readonly widget = injectWidget<TopAdvocatesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReferralProgramStore);
  protected readonly options = readTopAdvocatesOptions(this.widget.options);
  protected readonly users = this.store.users(() => ({
    sort: '-purchases',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
