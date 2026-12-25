import { Component, inject } from '@angular/core';
import { StoriesStore } from '@marketplace/community/stories/data-access';
import { KindCard } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { GUIDE_VIEWS } from '@marketplace/entities/guide/ui';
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
    KindCard,
    StoryStripCircles,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './story-strip-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class StoryStripWidget {
  protected readonly guideViews = GUIDE_VIEWS;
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
