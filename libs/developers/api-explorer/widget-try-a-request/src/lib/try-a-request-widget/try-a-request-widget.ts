import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ApiExplorerStore } from '@marketplace/developers/api-explorer/data-access';
import {
  TryARequestOptions,
  readTryARequestOptions,
} from '../try-a-request-options';
import { TRY_AREQUEST_QUESTIONS } from '../try-a-request-questions';

/** Sends a call to try the interface out. */
@Component({
  selector: 'developers-try-a-request-widget',
  imports: [WidgetForm],
  template: `
    <core-widget-form
      [options]="options"
      [questions]="questions"
      [send]="send"
      [hasHeading]="!label"
    />
  `,
})
export class TryARequestWidget {
  private readonly widget = injectWidget<TryARequestOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ApiExplorerStore);
  protected readonly options = readTryARequestOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('try-a-request', answers);
  protected readonly questions = TRY_AREQUEST_QUESTIONS;
}
