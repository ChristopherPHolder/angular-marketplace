import { Component, computed, inject, input, output } from '@angular/core';
import { PageSection, sectionsOf } from '@marketplace/core/editor/util';
import { PageHeading } from '@marketplace/core/layout/ui';
import { Conditions } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { ArticleWords } from '@marketplace/entities/article/model';
import { nameOfSection } from '@marketplace/content/page-builder/util';
import { SectionView } from '../section-view/section-view';

/**
 * A page made of sections, as visitors see it. While somebody builds it, every
 * section can be pressed, also those that only some people see.
 */
@Component({
  selector: 'content-page-view',
  imports: [MediaImage, PageHeading, SectionView, TextPipe],
  templateUrl: './page-view.html',
  styleUrl: './page-view.scss',
})
export class PageView {
  private readonly conditions = inject(Conditions);

  readonly words = input.required<ArticleWords>();
  readonly editing = input(false);
  /** The section somebody works on. */
  readonly current = input<string>();
  readonly chosen = output<string>();

  protected readonly sections = computed(() => {
    const sections = sectionsOf(this.words().body);
    return this.editing()
      ? sections
      : sections.filter(({ look }) => this.conditions.hold(look.when));
  });
  protected readonly nameOf = nameOfSection;

  protected pictureOf({ look }: PageSection): string | null {
    // Quotes in an address would end it. Everything else is harmless in there.
    return look.ground === 'picture' && look.picture
      ? `url("${encodeURI(look.picture.src).replaceAll('"', '%22')}")`
      : null;
  }
}
