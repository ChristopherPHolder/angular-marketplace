import { Component, computed, inject, signal } from '@angular/core';
import { Careers } from '@marketplace/company-site/careers/data-access';
import { CompanyTextPipe } from '@marketplace/company-site/parts/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { isJobTaking } from '@marketplace/entities/job/model';
import {
  ApplicationFormOptions,
  readApplicationFormOptions,
} from '../application-form-options';
import { ApplicationSteps } from '../application-steps/application-steps';

/** Applying for one job: a few questions, without an account. */
@Component({
  selector: 'company-site-application-form-widget',
  imports: [
    ApplicationSteps,
    Button,
    CompanyTextPipe,
    EmptyState,
    LoadFailure,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './application-form-widget.html',
  styleUrl: './application-form-widget.scss',
})
export class ApplicationFormWidget {
  private readonly widget = injectWidget<ApplicationFormOptions>();
  private readonly careers = inject(Careers);

  protected readonly options = readApplicationFormOptions(this.widget.options);
  protected readonly loaded = this.careers.job(
    () => this.widget.context['jobId'],
  );
  protected readonly job = computed(() =>
    this.loaded.hasValue() ? this.loaded.value() : undefined,
  );
  protected readonly isTaking = computed(() => {
    const job = this.job();
    return !!job && isJobTaking(job);
  });
  protected readonly isSent = signal(false);

  constructor() {
    this.careers.describeForm(this.loaded);
  }
}
