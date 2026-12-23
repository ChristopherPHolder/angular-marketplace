import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoryCard } from '@marketplace/entities/category/ui';
import { AffinitiesStore } from '@marketplace/personalization/affinities/data-access';
import {
  RisingInterestsOptions,
  readRisingInterestsOptions,
} from '../rising-interests-options';

/** Categories drawing more attention. */
@Component({
  selector: 'personalization-rising-interests-widget',
  imports: [
    Arrangement,
    CategoryCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './rising-interests-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !categories.value().items.length))`,
  },
})
export class RisingInterestsWidget {
  private readonly widget = injectWidget<RisingInterestsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AffinitiesStore);
  protected readonly options = readRisingInterestsOptions(this.widget.options);
  protected readonly categories = this.store.list(() => ({
    sort: '-listings',
    pageSize: this.options.count,
  }));
}
