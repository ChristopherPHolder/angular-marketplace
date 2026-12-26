import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Question, QuestionStatus } from '@marketplace/entities/question/model';
import { HelpedStore } from '@marketplace/listing/parts/data-access';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { AnswerForm, QuestionCard } from '@marketplace/listing/questions/ui';

/** One question of a list, with what its reader can do: say thanks, answer it, or hide it. */
@Component({
  selector: 'listing-question-item',
  imports: [Alert, AnswerForm, Button, NextSteps, QuestionCard, TextPipe],
  template: `
    <listing-question-card
      [question]="question()"
      [helpful]="helped.countOf('question', question())"
      [isOwn]="isOwn()"
      [isToAnswer]="canAnswer()"
      [withListing]="withListing()"
    >
      @if (canAnswer()) {
        @if (isAnswering()) {
          <listing-answer-form
            [before]="question().answer ?? ''"
            [busy]="work.isBusy()"
            (answered)="answer($event)"
            (cancelled)="isAnswering.set(false)"
          />
        } @else {
          <button
            type="button"
            dsButton
            size="small"
            [variant]="question().answer ? 'ghost' : 'primary'"
            (click)="isAnswering.set(true)"
          >
            {{ (question().answer ? 'Change the answer' : 'Answer') | text }}
          </button>
        }
      }
      @if (isStaff()) {
        <core-next-steps
          quiet
          [steps]="store.steps(question())"
          [busy]="work.isBusy()"
          (chosen)="move($event)"
        />
      }
    </listing-question-card>
    @if (work.problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class QuestionItem {
  readonly question = input.required<Question>();
  readonly withListing = input(false, { transform: booleanAttribute });
  /** It is about something they sell. */
  readonly canAnswer = input(false, { transform: booleanAttribute });

  protected readonly store = inject(QuestionsStore);
  protected readonly helped = inject(HelpedStore);
  private readonly session = inject(Session);
  private readonly permissions = inject(Permissions);

  protected readonly isOwn = computed(() => {
    const person = this.session.user()?.id;
    const { askedById, answeredById } = this.question();
    return !!person && [askedById, answeredById].includes(person);
  });
  protected readonly isStaff = computed(() =>
    this.permissions.can('operations.moderation.manage'),
  );
  protected readonly isAnswering = signal(false);
  protected readonly work = new Attempt();

  protected async answer(answer: string): Promise<void> {
    const { id } = this.question();
    const worked = await this.work.run(() => this.store.change(id, { answer }));
    if (worked) this.isAnswering.set(false);
  }

  protected move(status: QuestionStatus): void {
    void this.work.run(() => this.store.move(this.question(), status));
  }
}
