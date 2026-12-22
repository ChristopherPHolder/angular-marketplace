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
import { GuidePageHeader } from '../guide-page-header/guide-page-header';
import { GuidePageMainSection } from '../guide-page-main-section/guide-page-main-section';
import { GuidePageRelatedSection } from '../guide-page-related-section/guide-page-related-section';
import { GuidePageSkeleton } from '../guide-page-skeleton/guide-page-skeleton';
import { GuidePageSummary } from '../guide-page-summary/guide-page-summary';

/** Read it now, or keep it for later. */
@Component({
  selector: 'discovery-guide-page',
  imports: [
    ActionsMenu,
    GuidePageHeader,
    GuidePageMainSection,
    GuidePageRelatedSection,
    GuidePageSkeleton,
    GuidePageSummary,
    LoadFailure,
    Moments,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './guide-page.html',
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
export class GuidePage {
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
        title: guide ? guideTitle(guide) : 'Guide',
        description: guide?.summary,
        image: guide?.cover?.src,
      };
    });
  }
}
