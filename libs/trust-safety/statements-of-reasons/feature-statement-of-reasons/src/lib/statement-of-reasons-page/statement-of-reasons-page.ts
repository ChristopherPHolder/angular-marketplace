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
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Document,
  DocumentStatus,
  documentTitle,
} from '@marketplace/entities/document/model';
import {
  DocumentHighlight,
  DocumentInspector,
  DocumentLabel,
  DocumentTile,
  DocumentTitlePipe,
} from '@marketplace/entities/document/ui';
import { StatementsOfReasonsStore } from '@marketplace/trust-safety/statements-of-reasons/data-access';
import { StatementOfReasonsPageFacts } from '../statement-of-reasons-page-facts/statement-of-reasons-page-facts';
import { StatementOfReasonsPageStory } from '../statement-of-reasons-page-story/statement-of-reasons-page-story';

/** What was restricted, on what ground, and how to object. */
@Component({
  selector: 'trust-safety-statement-of-reasons-page',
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
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    StatementOfReasonsPageFacts,
    StatementOfReasonsPageStory,
    TextPipe,
  ],
  templateUrl: './statement-of-reasons-page.html',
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
export class StatementOfReasonsPage {
  private readonly store = inject(StatementsOfReasonsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('trust-safety.statements-of-reasons.manage'),
  );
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
  protected readonly steps = computed(() =>
    this.document.hasValue() &&
    this.permissions.can('trust-safety.statements-of-reasons.manage')
      ? this.store.steps(this.document.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const document = this.document.hasValue()
        ? this.document.value()
        : undefined;
      return {
        title: document ? documentTitle(document) : 'Statement of reasons',
        description: document?.summary,
        isPrivate: true,
      };
    });
  }

  protected async move(status: DocumentStatus): Promise<void> {
    const document = this.document.value();
    if (!document) return;
    await this.moving.run(async () =>
      this.document.set(await this.store.move(document, status)),
    );
  }
  protected async save(changes: Partial<Document>): Promise<void> {
    const document = this.document.value();
    if (!document) return;
    await this.saving.run(async () =>
      this.document.set(await this.store.change(document.id, changes)),
    );
  }
}
