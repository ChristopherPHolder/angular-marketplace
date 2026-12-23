import {
  Component,
  Injector,
  OnInit,
  inject,
  input,
  output,
  runInInjectionContext,
  signal,
} from '@angular/core';
import { Hiring } from '@marketplace/company-site/applications/data-access';
import {
  JOB_STEPS,
  jobDraftOf,
  toJobForm,
} from '@marketplace/company-site/applications/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { FormFlow } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { Job } from '@marketplace/entities/job/model';

/** The steps of a job. A new one is a draft until somebody publishes it. */
@Component({
  selector: 'company-site-vacancy-form',
  imports: [Button, FormFlowView, FormSuccess, MarketLink, TextPipe],
  template: `@if (flow().isDone()) {
      <core-form-success
        [heading]="
          job()
            ? 'It is changed.'
            : 'It is a draft. Publish it when everybody has read it.'
        "
        (again)="again.emit()"
      >
        <a dsButton coreMarketLink="company-site/applications/vacancies">{{
          'All jobs' | text
        }}</a>
      </core-form-success>
    } @else {
      <core-form-flow
        [flow]="flow()"
        [submitLabel]="job() ? 'Save the changes' : 'Save the draft'"
        (sent)="save()"
      />
    }`,
})
export class VacancyForm implements OnInit {
  readonly job = input<Job>();
  readonly again = output();

  private readonly injector = inject(Injector);
  private readonly hiring = inject(Hiring);
  private readonly me = inject(Session).user;
  private readonly market = inject(MarketStore);

  protected readonly flow = signal<FormFlow>(new FormFlow(JOB_STEPS));

  ngOnInit(): void {
    const job = this.job();
    this.flow.set(
      job
        ? new FormFlow(JOB_STEPS, { start: () => toJobForm(job) })
        : runInInjectionContext(this.injector, () =>
            injectFormFlow('company-site/applications/vacancy', JOB_STEPS),
          ),
    );
  }

  protected async save(): Promise<void> {
    const job = this.job();
    await this.flow().send(() =>
      this.hiring.saveJob(
        jobDraftOf(this.flow().answers(), {
          currency:
            job?.payFrom.currency ?? this.market.configuration().currency,
          managerId: job?.managerId ?? this.me()?.id ?? '',
          known: job?.questions,
        }),
        job?.id,
      ),
    );
  }
}
