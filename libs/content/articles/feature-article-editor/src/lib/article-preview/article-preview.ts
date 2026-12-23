import { Component, computed, inject, signal } from '@angular/core';
import { ContentBlocks } from '@marketplace/core/editor/ui';
import { cleanBlocks } from '@marketplace/core/editor/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { ArticleWriting } from '@marketplace/content/articles/data-access';

const SCREENS = [
  { value: 'phone', label: 'Phone', width: '24.375rem' },
  { value: 'tablet', label: 'Tablet', width: '48rem' },
  { value: 'desktop', label: 'Computer', width: '100%' },
] as const;

/** The article as people will read it, on the screens they have. */
@Component({
  selector: 'content-article-preview',
  imports: [
    ContentBlocks,
    MediaImage,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  template: `
    @let words = writing.words();
    <ds-segmented-control [label]="'Screen' | text" [(value)]="screen">
      @for (one of screens; track one.value) {
        <ds-segmented-option [value]="one.value">
          {{ one.label | text }}
        </ds-segmented-option>
      }
    </ds-segmented-control>
    <article [style.max-inline-size]="width()">
      <h1>{{ words.title || ('Title' | text) }}</h1>
      @if (words.summary) {
        <p>{{ words.summary }}</p>
      }
      @if (words.picture; as picture) {
        <core-media-image [picture]="picture" ratio="16 / 9" />
      }
      <core-content-blocks [blocks]="blocks()" />
    </article>
  `,
  styleUrl: './article-preview.scss',
})
export class ArticlePreview {
  protected readonly writing = inject(ArticleWriting);
  protected readonly screens = SCREENS;
  protected readonly screen = signal('desktop');
  protected readonly width = computed(
    () => SCREENS.find(({ value }) => value === this.screen())?.width,
  );
  /** Half-written blocks don't show up online either. */
  protected readonly blocks = computed(() =>
    cleanBlocks(this.writing.words().body),
  );
}
