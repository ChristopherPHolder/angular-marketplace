import { Component, computed } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  injectGuideAddress,
  injectGuideWords,
} from '@marketplace/discovery/guides/data-access';
import { GuideTagsOptions, readGuideTagsOptions } from '../guide-tags-options';

/** In `rem`: for a tag few guides have, and for the one most have. */
const [SMALL, LARGE] = [0.875, 1.375];

/** The tags of all guides, larger the more guides have them. Without any it isn't there. */
@Component({
  selector: 'discovery-guide-tags-widget',
  imports: [MarketLink, TextPipe],
  templateUrl: './guide-tags-widget.html',
  styleUrl: './guide-tags-widget.scss',
  host: { '[hidden]': '!tags().length' },
})
export class GuideTagsWidget {
  protected readonly options = readGuideTagsOptions(
    injectWidget<GuideTagsOptions>().options,
  );
  protected readonly address = injectGuideAddress();
  private readonly words = injectGuideWords(({ tags = [] }) => tags);
  /** Those most guides have, by name. */
  protected readonly tags = computed(() => {
    const most = [...this.words()]
      .sort((a, b) => b.count - a.count)
      .slice(0, this.options.count);
    const counts = most.map(({ count }) => count);
    const [low, high] = [Math.min(...counts), Math.max(...counts)];
    return most
      .map(({ word, count }) => ({
        word,
        size: SMALL + (LARGE - SMALL) * ((count - low) / (high - low || 1)),
      }))
      .sort((a, b) => a.word.localeCompare(b.word));
  });
}
