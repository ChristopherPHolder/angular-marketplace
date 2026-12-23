import { Component, inject } from '@angular/core';
import { StoriesStore } from '@marketplace/community/stories/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GuideCard } from '@marketplace/entities/guide/ui';
import { StoryStripCircles } from '../story-strip-circles/story-strip-circles';
import {
  StoryStripOptions,
  readStoryStripOptions,
} from '../story-strip-options';

/** What members have written lately, as a strip to look through. */
@Component({
  selector: 'community-story-strip-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    GuideCard,
    LoadingState,
    StoryStripCircles,
    TextPipe,
  ],
  templateUrl: './story-strip-widget.html',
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
export class StoryStripWidget {
  private readonly widget = injectWidget<StoryStripOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(StoriesStore);
  protected readonly design = this.widget.design ?? 'circles';
  protected readonly options = readStoryStripOptions(this.widget.options);
  protected readonly guides = this.store.list(() => ({
    sort: '-publishedAt',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
