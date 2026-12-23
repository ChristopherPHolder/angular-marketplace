import { Component, computed, inject, input, signal } from '@angular/core';
import { Hiring } from '@marketplace/company-site/applications/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { JobLabel } from '@marketplace/entities/job/ui';
import { VacancyForm } from '../vacancy-form/vacancy-form';

/** Writes a job, or changes one: `vacancy/new` or `vacancy/demo:4`. */
@Component({
  selector: 'company-site-vacancy-page',
  imports: [
    ErrorMessage,
    JobLabel,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
    VacancyForm,
  ],
  templateUrl: './vacancy-page.html',
})
export class VacancyPage {
  readonly id = input<string>();

  protected readonly isNew = computed(() => this.id() === 'new');
  protected readonly job = inject(Hiring).job(() =>
    this.isNew() ? undefined : this.id(),
  );
  /** Another one starts with an empty form. */
  protected readonly round = signal(0);

  constructor() {
    describePage(() => ({
      title: this.job.hasValue() ? this.job.value().title : 'Write a job',
      isPrivate: true,
    }));
  }
}
