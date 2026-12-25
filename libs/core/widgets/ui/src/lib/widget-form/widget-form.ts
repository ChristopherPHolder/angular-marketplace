import { Component, booleanAttribute, input, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess, SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { WidgetFrame } from '../widget-frame/widget-frame';

/** What a market can choose about every widget that asks something. */
export interface WidgetFormOptions {
  readonly title: string;
  readonly text: string;
  /** On the button. */
  readonly submit: string;
  /** Once it is sent. */
  readonly thanks: string;
  readonly whenEmpty?: 'hide' | 'say';
}

/**
 * A few questions beside why they are asked. Sends the answers, says thank you, and
 * says so when that didn't work.
 */
@Component({
  selector: 'core-widget-form',
  imports: [Alert, FormSuccess, SchemaForm, TextPipe, WidgetFrame],
  template: `
    <core-widget-frame
      [heading]="hasHeading() ? options().title : ''"
      [isMissing]="isMissing()"
      [whenEmpty]="options().whenEmpty ?? 'say'"
    >
      <ng-template>
        @if (isSent()) {
          <core-form-success
            [heading]="options().thanks | text"
            (again)="isSent.set(false)"
          />
        } @else {
          <div>
            <p>{{ options().text | text }}</p>
            <core-schema-form
              [schema]="questions()"
              [submitLabel]="options().submit"
              [busy]="sending.isBusy()"
              (submitted)="submit($event)"
            />
          </div>
          @if (sending.problem(); as problem) {
            <ds-alert tone="danger">{{ problem | text }}</ds-alert>
          }
        }
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    div {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    p {
      margin: 0;
      text-wrap: pretty;
    }
    @container (width >= 44rem) {
      div {
        grid-template-columns: 2fr 3fr;
      }
    }
  `,
})
export class WidgetForm {
  readonly options = input.required<WidgetFormOptions>();
  readonly questions = input.required<FormSchema>();
  /** Rejects when that didn't work. */
  readonly send = input.required<(answers: FormValues) => Promise<unknown>>();
  /** Not when something around the widget says it already. */
  readonly hasHeading = input(true, { transform: booleanAttribute });
  /** The page has nothing this could be about, such as a listing. */
  readonly isMissing = input(false, { transform: booleanAttribute });

  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected async submit(answers: FormValues): Promise<void> {
    this.isSent.set(await this.sending.run(() => this.send()(answers)));
  }
}
