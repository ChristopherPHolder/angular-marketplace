import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserRow } from '@marketplace/entities/user/ui';
import { ProfilesStore } from '@marketplace/personalization/profiles/data-access';
import {
  DuplicateProfilesOptions,
  readDuplicateProfilesOptions,
} from '../duplicate-profiles-options';

/** Profiles that may belong to the same person. */
@Component({
  selector: 'personalization-duplicate-profiles-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserRow,
  ],
  templateUrl: './duplicate-profiles-widget.html',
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
export class DuplicateProfilesWidget {
  private readonly widget = injectWidget<DuplicateProfilesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProfilesStore);
  protected readonly options = readDuplicateProfilesOptions(
    this.widget.options,
  );
  protected readonly users = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'invited' },
    pageSize: this.options.count,
  }));
}
