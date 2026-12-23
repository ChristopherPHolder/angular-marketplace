import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { articleIn, articleToEdit } from '@marketplace/entities/article/model';
import { PageView } from '@marketplace/content/page-builder/ui';
import { PublishedPages } from '@marketplace/content/pages/data-access';

/** A page the market built itself, such as about us or an offer. */
@Component({
  selector: 'content-page-page',
  imports: [
    Alert,
    LoadFailure,
    MarketLink,
    PageLayout,
    PageView,
    Skeleton,
    Slot,
    TextPipe,
  ],
  template: `
    <core-page-layout page="content/pages/page">
      <ng-template coreSlot="main">
        @if (words(); as words) {
          @if (asked().draft; as id) {
            <ds-alert tone="info">
              {{ 'Only you and your colleagues see it like this.' | text }}
              <a [coreMarketLink]="'content/page-builder/page-builder/' + id">
                {{ 'Edit' | text }}
              </a>
            </ds-alert>
          }
          <content-page-view [words]="words" [attr.lang]="words.language" />
        } @else if (page.error()) {
          <core-load-failure [error]="page.error()" (retry)="page.reload()" />
        } @else {
          <ds-skeleton shape="block" height="480px" />
        }
      </ng-template>
    </core-page-layout>
  `,
  styles: `
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class PagePage {
  private readonly route = inject(ActivatedRoute);
  private readonly path = toSignal(this.route.paramMap, { requireSync: true });
  private readonly query = toSignal(this.route.queryParamMap, {
    requireSync: true,
  });
  private readonly texts = inject(Texts);

  protected readonly asked = computed(() => ({
    slug: this.path().get('slug') ?? '',
    draft: this.query().get('draft') ?? undefined,
  }));
  protected readonly page = inject(PublishedPages).page(this.asked);
  /** In the language of whoever reads it, as far as somebody translated it. */
  protected readonly words = computed(() => {
    if (!this.page.hasValue()) return undefined;
    const page = this.page.value();
    return this.asked().draft
      ? { ...articleToEdit(page), language: page.language }
      : articleIn(page, this.texts.language());
  });

  constructor() {
    describePage(() => {
      const page = this.page.hasValue() ? this.page.value() : undefined;
      const words = this.words();
      const isAsWritten = words?.language === page?.language;
      return {
        title: (isAsWritten && page?.searchTitle) || (words?.title ?? 'Page'),
        description: (isAsWritten && page?.searchDescription) || words?.summary,
        image: words?.picture?.src,
        isPrivate: !page || page.unlisted || Boolean(this.asked().draft),
      };
    });
  }
}
