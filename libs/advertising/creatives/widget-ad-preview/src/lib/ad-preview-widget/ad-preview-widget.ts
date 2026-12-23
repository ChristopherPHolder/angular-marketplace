import { Component, inject } from '@angular/core';
import { CreativesStore } from '@marketplace/advertising/creatives/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Image } from '@marketplace/design-system/image';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CampaignTitlePipe } from '@marketplace/entities/campaign/ui';
import { AdPreviewOptions, readAdPreviewOptions } from '../ad-preview-options';

/** What the newest ad looks like to the people who see it. */
@Component({
  selector: 'advertising-ad-preview-widget',
  imports: [
    Button,
    CampaignTitlePipe,
    EmptyState,
    ErrorMessage,
    Image,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './ad-preview-widget.html',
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
    .wide {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    @container (width >= 44rem) {
      .wide {
        grid-template-columns: 1fr 1fr;
        align-items: center;
      }
    }
    .picture {
      overflow: hidden;
      border-radius: var(--radius);
    }
    .over {
      margin: 0;
      color: var(--color-primary);
      font-weight: 600;
    }
    h2 {
      margin: calc(var(--space) * 2) 0;
      font: 700 clamp(1.5rem, 6cqi, 2.5rem) / 1.15 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 55ch;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((campaigns.hasValue() && !campaigns.value().items.length))`,
  },
})
export class AdPreviewWidget {
  private readonly widget = injectWidget<AdPreviewOptions>();
  private readonly store = inject(CreativesStore);
  protected readonly options = readAdPreviewOptions(this.widget.options);
  protected readonly campaigns = this.store.list(() => ({
    sort: '-startsAt',
    pageSize: 1,
  }));
}
