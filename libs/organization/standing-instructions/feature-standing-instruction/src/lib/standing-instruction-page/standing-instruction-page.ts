import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { documentTitle } from '@marketplace/entities/document/model';
import {
  DocumentHighlight,
  DocumentInspector,
  DocumentLabel,
  DocumentTile,
  DocumentTitlePipe,
} from '@marketplace/entities/document/ui';
import { StandingInstructionsStore } from '@marketplace/organization/standing-instructions/data-access';
import { StandingInstructionPageFacts } from '../standing-instruction-page-facts/standing-instruction-page-facts';
import { StandingInstructionPageStory } from '../standing-instruction-page-story/standing-instruction-page-story';

/** What it asks for and which units it applies to. */
@Component({
  selector: 'organization-standing-instruction-page',
  imports: [
    ActionsMenu,
    Arrangement,
    DocumentHighlight,
    DocumentInspector,
    DocumentLabel,
    DocumentTile,
    DocumentTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    Slot,
    StandingInstructionPageFacts,
    StandingInstructionPageStory,
    TextPipe,
  ],
  templateUrl: './standing-instruction-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class StandingInstructionPage {
  private readonly store = inject(StandingInstructionsStore);

  protected readonly id = injectRouteId();
  protected readonly document = this.store.document(this.id);
  private readonly around = this.store.documents(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const document = this.document.hasValue()
      ? this.document.value()
      : undefined;
    return [
      { label: 'Valid from', at: document?.startsAt },
      { label: 'Valid until', at: document?.endsAt },
      { label: 'Keep until', at: document?.keepUntil },
      { label: 'Updated', at: document?.updatedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const document = this.document.hasValue()
        ? this.document.value()
        : undefined;
      return {
        title: document ? documentTitle(document) : 'Standing instruction',
        description: document?.summary,
        isPrivate: true,
      };
    });
  }
}
