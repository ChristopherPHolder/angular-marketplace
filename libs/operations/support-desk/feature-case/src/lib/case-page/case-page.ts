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
import { Case, CaseStatus, caseTitle } from '@marketplace/entities/case/model';
import {
  CaseHighlight,
  CaseInspector,
  CaseLabel,
  CaseTile,
  CaseTitlePipe,
} from '@marketplace/entities/case/ui';
import { SupportDeskStore } from '@marketplace/operations/support-desk/data-access';
import { CasePageFacts } from '../case-page-facts/case-page-facts';
import { CasePageStory } from '../case-page-story/case-page-story';

/** What they wrote, what we answered, and what comes next. */
@Component({
  selector: 'operations-case-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CaseHighlight,
    CaseInspector,
    CaseLabel,
    CasePageFacts,
    CasePageStory,
    CaseTile,
    CaseTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './case-page.html',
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
export class CasePage {
  private readonly store = inject(SupportDeskStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('operations.support-desk.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly supportCase = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const supportCase = this.supportCase.hasValue()
      ? this.supportCase.value()
      : undefined;
    return [
      { label: 'Opened', at: supportCase?.openedAt },
      { label: 'Updated', at: supportCase?.updatedAt },
      { label: 'Answer until', at: supportCase?.answerBy },
    ];
  });
  protected readonly steps = computed(() =>
    this.supportCase.hasValue() &&
    this.permissions.can('operations.support-desk.manage')
      ? this.store.steps(this.supportCase.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const supportCase = this.supportCase.hasValue()
        ? this.supportCase.value()
        : undefined;
      return {
        title: supportCase ? caseTitle(supportCase) : 'Case',
        description: supportCase?.text,
        isPrivate: true,
      };
    });
  }

  protected async move(status: CaseStatus): Promise<void> {
    const supportCase = this.supportCase.value();
    if (!supportCase) return;
    await this.moving.run(async () =>
      this.supportCase.set(await this.store.move(supportCase, status)),
    );
  }
  protected async save(changes: Partial<Case>): Promise<void> {
    const supportCase = this.supportCase.value();
    if (!supportCase) return;
    await this.saving.run(async () =>
      this.supportCase.set(await this.store.change(supportCase.id, changes)),
    );
  }
}
