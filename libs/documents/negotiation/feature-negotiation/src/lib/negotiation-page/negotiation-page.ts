import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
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
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { NegotiationStore } from '@marketplace/documents/negotiation/data-access';
import { Document, documentTitle } from '@marketplace/entities/document/model';
import {
  DocumentHighlight,
  DocumentInspector,
  DocumentLabel,
  DocumentTile,
  DocumentTitlePipe,
} from '@marketplace/entities/document/ui';
import { NegotiationPageFacts } from '../negotiation-page-facts/negotiation-page-facts';
import { NegotiationPageStory } from '../negotiation-page-story/negotiation-page-story';

/** What each side changed, and what is still open. */
@Component({
  selector: 'documents-negotiation-page',
  imports: [
    ActionsMenu,
    Alert,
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
    NegotiationPageFacts,
    NegotiationPageStory,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './negotiation-page.html',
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
export class NegotiationPage {
  private readonly store = inject(NegotiationStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly document = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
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
        title: document ? documentTitle(document) : 'Negotiation',
        description: document?.summary,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Document>): Promise<void> {
    const document = this.document.value();
    if (!document) return;
    await this.saving.run(async () =>
      this.document.set(await this.store.change(document.id, changes)),
    );
  }
}
