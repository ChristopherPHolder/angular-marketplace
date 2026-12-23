import { Component, inject } from '@angular/core';
import { CustomersStoriesStore } from '@marketplace/company-site/customers-stories/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ArticleTitlePipe } from '@marketplace/entities/article/ui';
import {
  StoryOfTheWeekOptions,
  readStoryOfTheWeekOptions,
} from '../story-of-the-week-options';

/** One customer and what they did with the marketplace. */
@Component({
  selector: 'company-site-story-of-the-week-widget',
  imports: [
    ArticleTitlePipe,
    Button,
    EmptyState,
    ErrorMessage,
    Icon,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './story-of-the-week-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((articles.hasValue() && !articles.value().items.length))`,
  },
})
export class StoryOfTheWeekWidget {
  private readonly widget = injectWidget<StoryOfTheWeekOptions>();
  private readonly store = inject(CustomersStoriesStore);
  protected readonly options = readStoryOfTheWeekOptions(this.widget.options);
  protected readonly articles = this.store.list(() => ({
    sort: '-publishedAt',
    filters: { status: 'published' },
    pageSize: 1,
  }));
}
