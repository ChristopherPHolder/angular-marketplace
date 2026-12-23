import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MediaAssetTitlePipe } from '@marketplace/entities/media-asset/ui';
import { VisualStore } from '@marketplace/merchandising/visual/data-access';
import { TopImageOptions, readTopImageOptions } from '../top-image-options';

/** The picture that was added last. */
@Component({
  selector: 'merchandising-top-image-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    Icon,
    LoadingState,
    MarketLink,
    MediaAssetTitlePipe,
    TextPipe,
  ],
  templateUrl: './top-image-widget.html',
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
    .mark {
      display: grid;
      place-content: center;
      min-block-size: 5rem;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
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
    '[hidden]': `options.whenEmpty === 'hide' && ((mediaAssets.hasValue() && !mediaAssets.value().items.length))`,
  },
})
export class TopImageWidget {
  private readonly widget = injectWidget<TopImageOptions>();
  private readonly store = inject(VisualStore);
  protected readonly options = readTopImageOptions(this.widget.options);
  protected readonly mediaAssets = this.store.list(() => ({
    sort: '-uploadedAt',
    filters: { status: 'ready' },
    pageSize: 1,
  }));
}
