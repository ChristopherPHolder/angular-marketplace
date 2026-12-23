import { Component, computed, inject } from '@angular/core';
import { ExpertsStore } from '@marketplace/community/experts/data-access';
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
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Question, questionTitle } from '@marketplace/entities/question/model';
import {
  QuestionCard,
  QuestionHighlight,
  QuestionInspector,
  QuestionLabel,
  QuestionTitlePipe,
} from '@marketplace/entities/question/ui';
import { ExpertPageFacts } from '../expert-page-facts/expert-page-facts';

/** What they were asked, and what they said. */
@Component({
  selector: 'community-expert-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    ExpertPageFacts,
    LoadFailure,
    LoadingState,
    PageLayout,
    QuestionCard,
    QuestionHighlight,
    QuestionInspector,
    QuestionLabel,
    QuestionTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './expert-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ExpertPage {
  private readonly store = inject(ExpertsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly question = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const question = this.question.hasValue()
        ? this.question.value()
        : undefined;
      return {
        title: question ? questionTitle(question) : 'Expert',
        description: question?.answer,
      };
    });
  }

  protected async save(changes: Partial<Question>): Promise<void> {
    const question = this.question.value();
    if (!question) return;
    await this.saving.run(async () =>
      this.question.set(await this.store.change(question.id, changes)),
    );
  }
}
