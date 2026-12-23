import {
  Component,
  Injector,
  OnInit,
  inject,
  input,
  output,
  runInInjectionContext,
} from '@angular/core';
import { Careers } from '@marketplace/company-site/careers/data-access';
import { applicationSteps } from '@marketplace/company-site/careers/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { FormFlow } from '@marketplace/core/forms/util';
import { Job } from '@marketplace/entities/job/model';

/** The questions of one job. What somebody wrote is still there when they come back. */
@Component({
  selector: 'company-site-application-steps',
  imports: [FormFlowView],
  template: `<core-form-flow
    [flow]="flow"
    submitLabel="Send my application"
    (sent)="send()"
  />`,
})
export class ApplicationSteps implements OnInit {
  readonly job = input.required<Job>();
  readonly sent = output();

  private readonly careers = inject(Careers);
  private readonly injector = inject(Injector);

  protected flow!: FormFlow;

  ngOnInit(): void {
    const job = this.job();
    this.flow = runInInjectionContext(this.injector, () =>
      injectFormFlow(`company-site/careers/${job.id}`, applicationSteps(job)),
    );
  }

  protected async send(): Promise<void> {
    const isSent = await this.flow.send(() =>
      this.careers.apply(this.job(), this.flow.answers()),
    );
    if (isSent) this.sent.emit();
  }
}
