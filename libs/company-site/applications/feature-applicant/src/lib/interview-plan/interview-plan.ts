import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  ChoicePipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import {
  APPLICATION_INTERVIEW_KIND_OPTIONS,
  ApplicationInterview,
} from '@marketplace/entities/job-application/model';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'day', label: 'Day', type: 'date', required: true },
    { name: 'time', label: 'Time', type: 'time', required: true },
    {
      name: 'kind',
      label: 'How',
      type: 'choice',
      required: true,
      options: APPLICATION_INTERVIEW_KIND_OPTIONS,
    },
  ],
};

/** When somebody talks to an applicant, and how. Whoever plans it is the one they meet. */
@Component({
  selector: 'company-site-interview-plan',
  imports: [Button, ChoicePipe, SchemaForm, TextPipe, TimePipe],
  template: `<h2>{{ 'Interviews' | text }}</h2>
    <ul>
      @for (one of planned(); track one.interview) {
        <li [class.over]="one.isOver">
          <div>
            <strong>{{ one.interview.at | time: 'with-day' }}</strong>
            <span
              >{{ one.interview.kind | choice: kinds }}
              @if (one.interview.withName) {
                , {{ one.interview.withName }}
              }
            </span>
          </div>
          @if (!readonly() && !one.isOver) {
            <button
              type="button"
              dsButton
              size="small"
              variant="ghost"
              [disabled]="busy()"
              (click)="cancelled.emit(one.interview)"
            >
              {{ 'Cancel it' | text }}
            </button>
          }
        </li>
      } @empty {
        <li>{{ 'Nobody has talked to them yet.' | text }}</li>
      }
    </ul>
    @if (!readonly()) {
      @if (isPlanning()) {
        <core-schema-form
          [schema]="schema"
          [busy]="busy()"
          submitLabel="Plan it"
          (submitted)="plan($event)"
        />
        <button
          type="button"
          dsButton
          variant="ghost"
          (click)="isPlanning.set(false)"
        >
          {{ 'Back' | text }}
        </button>
      } @else {
        <button
          type="button"
          dsButton
          variant="secondary"
          (click)="isPlanning.set(true)"
        >
          {{ 'Plan an interview' | text }}
        </button>
      }
    }`,
  styleUrl: './interview-plan.scss',
})
export class InterviewPlan {
  readonly interviews = input.required<readonly ApplicationInterview[]>();
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly busy = input(false, { transform: booleanAttribute });
  readonly made = output<ApplicationInterview>();
  readonly cancelled = output<ApplicationInterview>();

  private readonly me = inject(Session).user;

  protected readonly schema = SCHEMA;
  protected readonly kinds = APPLICATION_INTERVIEW_KIND_OPTIONS;
  protected readonly isPlanning = signal(false);
  protected readonly planned = computed(() =>
    this.interviews().map((interview) => ({
      interview,
      isOver: Date.parse(interview.at) < Date.now(),
    })),
  );

  protected plan({ day, time, kind }: FormValues): void {
    this.isPlanning.set(false);
    this.made.emit({
      at: new Date(`${String(day)}T${String(time)}:00Z`).toISOString(),
      kind: kind as ApplicationInterview['kind'],
      withId: this.me()?.id ?? '',
      withName: this.me()?.name ?? '',
    });
  }
}
