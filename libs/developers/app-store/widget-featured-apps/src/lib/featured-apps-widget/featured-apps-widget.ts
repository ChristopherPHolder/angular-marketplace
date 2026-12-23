import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AppStoreStore } from '@marketplace/developers/app-store/data-access';
import { AppCard } from '@marketplace/entities/app/ui';
import {
  FeaturedAppsOptions,
  readFeaturedAppsOptions,
} from '../featured-apps-options';

/** Apps others have found useful. */
@Component({
  selector: 'developers-featured-apps-widget',
  imports: [
    AppCard,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './featured-apps-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((apps.hasValue() && !apps.value().items.length))`,
  },
})
export class FeaturedAppsWidget {
  private readonly widget = injectWidget<FeaturedAppsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AppStoreStore);
  protected readonly options = readFeaturedAppsOptions(this.widget.options);
  protected readonly apps = this.store.list(() => ({
    sort: '-installs',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
