import { Directive, OnInit, inject, input } from '@angular/core';
import { ErrorReporter } from '@marketplace/core/errors/util';

/** Takes the place of a widget that broke: reports it and shows nothing. */
@Directive({ selector: '[coreWidgetFailure]' })
export class WidgetFailure implements OnInit {
  private readonly errors = inject(ErrorReporter);

  /** The widget's name. */
  readonly coreWidgetFailure = input.required<string>();
  readonly error = input.required<unknown>();

  ngOnInit(): void {
    this.errors.report(this.error(), `widget ${this.coreWidgetFailure()}`);
  }
}
