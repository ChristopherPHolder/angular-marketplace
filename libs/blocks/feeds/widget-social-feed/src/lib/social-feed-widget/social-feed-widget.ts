import { Component, inject } from '@angular/core';
import { FeedsStore } from '@marketplace/blocks/feeds/data-access';
import { KindCard } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { GUIDE_VIEWS } from '@marketplace/entities/guide/ui';
import {
  SocialFeedOptions,
  readSocialFeedOptions,
} from '../social-feed-options';

/** Guides and stories from the people of the market. */
@Component({
  selector: 'blocks-social-feed-widget',
  imports: [Arrangement, Each, KindCard, TextPipe, WidgetFrame],
  templateUrl: './social-feed-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SocialFeedWidget {
  protected readonly guideViews = GUIDE_VIEWS;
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
