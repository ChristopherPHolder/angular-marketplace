import { Component, inject } from '@angular/core';
import { FeedsStore } from '@marketplace/blocks/feeds/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GuideCard } from '@marketplace/entities/guide/ui';
import {
  SocialFeedOptions,
  readSocialFeedOptions,
} from '../social-feed-options';

/** Guides and stories from the people of the market. */
@Component({
  selector: 'blocks-social-feed-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    GuideCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './social-feed-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((guides.hasValue() && !guides.value().items.length))`,
  },
})
export class SocialFeedWidget {
  private readonly widget = injectWidget<SocialFeedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FeedsStore);
  protected readonly design = this.widget.design ?? 'grid';
  protected readonly options = readSocialFeedOptions(this.widget.options);
  protected readonly guides = this.store.guides(() => ({
    sort: '-publishedAt',
    pageSize: this.options.count,
  }));
  protected readonly like = this.design === 'slider' ? 'carousel' : 'grid';
}
