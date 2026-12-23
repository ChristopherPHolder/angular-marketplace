import { Component, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  WORKFLOW_TEAM_OPTIONS,
  WorkflowDraft,
} from '@marketplace/entities/workflow/model';

export type StartAnswers = Pick<WorkflowDraft, 'name' | 'team' | 'purpose'>;

/** The few things to say about something new, before there is anything to edit. */
@Component({
  selector: 'automation-start-form',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="value()"
    [submitLabel]="submitLabel()"
    [busy]="busy()"
    (submitted)="start($event)"
  />`,
})
export class StartForm {
  readonly value = input<FormValues>({ team: 'orders' });
  readonly submitLabel = input('Go on');
  readonly busy = input(false);

  readonly started = output<StartAnswers>();

  protected readonly schema: FormSchema = {
    fields: [
      {
        name: 'name',
        label: 'What it is called',
        type: 'text',
        required: true,
        max: 80,
        help: 'Say what it does, such as “Check large orders”.',
      },
      {
        name: 'team',
        label: 'For which team',
        type: 'choice',
        required: true,
        options: WORKFLOW_TEAM_OPTIONS,
      },
      {
        name: 'purpose',
        label: 'What it is good for',
        type: 'long-text',
        max: 300,
      },
    ],
  };

  protected start({ name, team, purpose }: FormValues): void {
    this.started.emit({
      name: String(name).trim(),
      team: team as WorkflowDraft['team'],
      ...(purpose ? { purpose: String(purpose) } : {}),
    });
  }
}
