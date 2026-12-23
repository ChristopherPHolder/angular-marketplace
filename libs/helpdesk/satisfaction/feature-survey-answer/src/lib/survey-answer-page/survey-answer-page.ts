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
import { Form, FormStatus, formTitle } from '@marketplace/entities/form/model';
import {
  FormHighlight,
  FormInspector,
  FormLabel,
  FormTile,
  FormTitlePipe,
} from '@marketplace/entities/form/ui';
import { SatisfactionStore } from '@marketplace/helpdesk/satisfaction/data-access';
import { SurveyAnswerPageFacts } from '../survey-answer-page-facts/survey-answer-page-facts';
import { SurveyAnswerPageStory } from '../survey-answer-page-story/survey-answer-page-story';

/** What one customer scored and wrote. */
@Component({
  selector: 'helpdesk-survey-answer-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    FormHighlight,
    FormInspector,
    FormLabel,
    FormTile,
    FormTitlePipe,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    SurveyAnswerPageFacts,
    SurveyAnswerPageStory,
    TextPipe,
  ],
  templateUrl: './survey-answer-page.html',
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
export class SurveyAnswerPage {
  private readonly store = inject(SatisfactionStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('helpdesk.satisfaction.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly form = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const form = this.form.hasValue() ? this.form.value() : undefined;
    return [
      { label: 'Opens', at: form?.opensAt },
      { label: 'Closes', at: form?.closesAt },
      { label: 'Changed', at: form?.updatedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.form.hasValue() && this.permissions.can('helpdesk.satisfaction.manage')
      ? this.store.steps(this.form.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const form = this.form.hasValue() ? this.form.value() : undefined;
      return {
        title: form ? formTitle(form) : 'Survey answer',
        description: form?.intro,
        isPrivate: true,
      };
    });
  }

  protected async move(status: FormStatus): Promise<void> {
    const form = this.form.value();
    if (!form) return;
    await this.moving.run(async () =>
      this.form.set(await this.store.move(form, status)),
    );
  }
  protected async save(changes: Partial<Form>): Promise<void> {
    const form = this.form.value();
    if (!form) return;
    await this.saving.run(async () =>
      this.form.set(await this.store.change(form.id, changes)),
    );
  }
}
