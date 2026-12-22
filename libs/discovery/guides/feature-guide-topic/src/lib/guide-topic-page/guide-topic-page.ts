import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { guideTitle } from '@marketplace/entities/guide/model';
import { GuideTopicPageHeader } from '../guide-topic-page-header/guide-topic-page-header';
import { GuideTopicPageMainSection } from '../guide-topic-page-main-section/guide-topic-page-main-section';
import { GuideTopicPageRelatedSection } from '../guide-topic-page-related-section/guide-topic-page-related-section';
import { GuideTopicPageSkeleton } from '../guide-topic-page-skeleton/guide-topic-page-skeleton';
import { GuideTopicPageSummary } from '../guide-topic-page-summary/guide-topic-page-summary';

/** All advice about one subject. */
@Component({
  selector: 'discovery-guide-topic-page',
  imports: [
    ActionsMenu,
    GuideTopicPageHeader,
    GuideTopicPageMainSection,
    GuideTopicPageRelatedSection,
    GuideTopicPageSkeleton,
    GuideTopicPageSummary,
    LoadFailure,
    Moments,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './guide-topic-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block: calc(var(--space) * 6);
    }
    .columns > div {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 8);
      min-inline-size: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
    }
  `,
})
export class GuideTopicPage {
  private readonly store = inject(GuidesStore);

  protected readonly id = injectRouteId();
  protected readonly guide = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const guide = this.guide.hasValue() ? this.guide.value() : undefined;
    return [
      { label: 'Starts', at: guide?.startsAt },
      { label: 'Published', at: guide?.publishedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const guide = this.guide.hasValue() ? this.guide.value() : undefined;
      return {
        title: guide ? guideTitle(guide) : 'Guide topic',
        description: guide?.summary,
        image: guide?.cover?.src,
      };
    });
  }
}
