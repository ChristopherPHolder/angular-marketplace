import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { USER_ROLE_OPTIONS } from '@marketplace/entities/user/model';
import { UserLabel, UserTitlePipe } from '@marketplace/entities/user/ui';
import { AuthenticationPolicyStore } from '@marketplace/identity/authentication-policy/data-access';
import {
  WithoutSecondFactorOptions,
  readWithoutSecondFactorOptions,
} from '../without-second-factor-options';

/** Staff who have only a password. */
@Component({
  selector: 'identity-without-second-factor-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Table,
    TableContainer,
    TextPipe,
    UserLabel,
    UserTitlePipe,
  ],
  templateUrl: './without-second-factor-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class WithoutSecondFactorWidget {
  private readonly widget = injectWidget<WithoutSecondFactorOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AuthenticationPolicyStore);
  protected readonly options = readWithoutSecondFactorOptions(
    this.widget.options,
  );
  protected readonly users = this.store.users(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.users.hasValue() ? (this.users.value()?.items ?? []) : [];
    const fitting = all.filter(({ verified }) => !verified);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
  protected readonly roleOptions = USER_ROLE_OPTIONS;
}
