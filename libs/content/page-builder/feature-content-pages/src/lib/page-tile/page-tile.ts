import { Component, computed, input, output } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Article } from '@marketplace/entities/article/model';
import { ArticleMarks } from '@marketplace/content/articles/ui';
import { PageSketch } from '@marketplace/content/page-builder/ui';

/** One page: how it is built, where it stands, and what can be done with it. */
@Component({
  selector: 'content-page-tile',
  imports: [
    ArticleMarks,
    Button,
    DatePipe,
    Icon,
    MarketLink,
    PageSketch,
    TextPipe,
  ],
  template: `
    @let one = page();
    <content-page-sketch [blocks]="blocks()" />
    <div class="about">
      <h2>
        <a [coreMarketLink]="'content/page-builder/page-builder/' + one.id">{{
          one.title
        }}</a>
      </h2>
      <small>/{{ one.slug }}</small>
      <content-article-marks [article]="one" />
      <small>{{
        'Changed on {date}' | text: { date: one.updatedAt | date }
      }}</small>
    </div>
    <div class="actions">
      <a
        dsButton
        size="small"
        variant="ghost"
        [coreMarketLink]="'content/page-builder/page-preview/' + one.id"
      >
        <ds-icon name="eye" /> {{ 'Preview' | text }}
      </a>
      @if (canWrite()) {
        <button
          type="button"
          dsButton
          size="small"
          variant="ghost"
          [disabled]="busy()"
          [attr.aria-label]="'Copy {title}' | text: { title: one.title }"
          (click)="copied.emit()"
        >
          <ds-icon name="copy" /> {{ 'Copy' | text }}
        </button>
        @if (one.status === 'draft' || one.status === 'archived') {
          <button
            type="button"
            dsButton
            size="small"
            variant="ghost"
            [disabled]="busy()"
            [attr.aria-label]="'Remove {name}' | text: { name: one.title }"
            (click)="removed.emit()"
          >
            <ds-icon name="trash" />
          </button>
        }
      }
    </div>
  `,
  styleUrl: './page-tile.scss',
})
export class PageTile {
  readonly page = input.required<Article>();
  readonly canWrite = input(false);
  readonly busy = input(false);
  readonly copied = output<void>();
  readonly removed = output<void>();

  /** As its editors left it, also when visitors still see it as it was. */
  protected readonly blocks = computed(
    () => this.page().changes?.body ?? this.page().body,
  );
}
