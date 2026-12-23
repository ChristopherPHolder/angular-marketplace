import { Directive, OnInit, inject, input, output } from '@angular/core';
import { ErrorReporter } from '@marketplace/core/errors/util';

/**
 * For the `@error` part of a `@boundary`: reports what broke and draws nothing.
 * `<ng-container coreReportFailure="widget listing/details/gallery" [error]="$error" />`
 */
@Directive({ selector: '[coreReportFailure]' })
export class ReportFailure implements OnInit {
  private readonly errors = inject(ErrorReporter);

  /** What was being drawn. */
  readonly coreReportFailure = input.required<string>();
  readonly error = input.required<unknown>();
  readonly reported = output<void>();

  ngOnInit(): void {
    this.errors.report(this.error(), this.coreReportFailure());
    this.reported.emit();
  }
}
