import { WritableSignal, computed, linkedSignal, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSchema, FormValues } from './form-schema';

export interface FormStep {
  readonly name: string;
  readonly schema: FormSchema;
}

export interface FormFlowSettings {
  /** What is there already, such as the thing somebody changes. */
  readonly start?: () => FormValues;
  /** What to say when sending fails. The answers are still there then. */
  readonly problem?: string | ((error: unknown) => string);
}

/**
 * Somebody going through a form: which step they are at, what they answered, and
 * whether it was sent. A form with several steps ends with looking it all over.
 */
export class FormFlow {
  private readonly at = signal(0);
  private readonly done = signal(false);
  private readonly sending: Attempt;

  readonly answers: WritableSignal<FormValues>;
  /** Counts from zero. */
  readonly step = this.at.asReadonly();
  readonly current = computed(() => this.steps[this.at()]);
  readonly isReviewing = computed(() => this.at() === this.steps.length);
  readonly isDone = this.done.asReadonly();
  readonly isBusy;
  /** In English: put it through the `text` pipe. */
  readonly problem;

  constructor(
    readonly steps: readonly FormStep[],
    {
      start = () => ({}),
      problem = 'That didn’t work. Your answers are still here, so try it again.',
    }: FormFlowSettings = {},
  ) {
    this.answers = linkedSignal(start);
    this.sending = new Attempt(problem);
    this.isBusy = this.sending.isBusy;
    this.problem = this.sending.problem;
  }

  /** Remembers answers and stays where it is. */
  keep(answers: FormValues): void {
    this.answers.update((known) => ({ ...known, ...answers }));
  }

  /** Remembers the answers of a step and goes on. */
  next(answers: FormValues): void {
    this.keep(answers);
    this.at.update((step) => Math.min(step + 1, this.steps.length));
  }

  goTo(step: number): void {
    this.at.set(step);
  }

  /** @returns whether it worked */
  async send(does: () => Promise<unknown>): Promise<boolean> {
    this.done.set(false);
    const isDone = await this.sending.run(does);
    this.done.set(isDone);
    return isDone;
  }

  startAgain(): void {
    this.answers.set({});
    this.at.set(0);
    this.done.set(false);
  }
}
