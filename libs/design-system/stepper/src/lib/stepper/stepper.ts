import {
  Component,
  DOCUMENT,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  model,
} from '@angular/core';
import { STEP_PROGRESS, Step, StepProgress } from '../step/step';

/** A longer task in parts: where someone is, what is done and what comes next. */
@Component({
  selector: 'ds-stepper',
  templateUrl: './stepper.html',
  styleUrl: './stepper.scss',
  providers: [{ provide: STEP_PROGRESS, useExisting: Stepper }],
})
export class Stepper implements StepProgress {
  /** What the steps lead to, such as `Checkout`. */
  readonly label = input.required<string>();
  /** Read out behind the label of a step that is done. */
  readonly completedLabel = input<string>();
  readonly invalidLabel = input<string>();
  /** Whether a step only opens once those before it are completed. */
  readonly linear = input(true, { transform: booleanAttribute });

  /** Counted from 0. */
  readonly current = model(0);

  private readonly document = inject(DOCUMENT);
  private readonly steps = contentChildren(Step);

  readonly currentStep = computed(() => this.steps().at(this.current()));

  protected readonly items = computed(() => {
    const completed = this.steps().map(
      (step, index) => step.completed() ?? index < this.current(),
    );
    return this.steps().map((step, index) => ({
      step,
      number: index + 1,
      current: index === this.current(),
      completed: completed[index],
      reachable: !this.linear() || completed.slice(0, index).every(Boolean),
      state: step.invalid()
        ? this.invalidLabel()
        : completed[index]
          ? this.completedLabel()
          : undefined,
    }));
  });

  constructor() {
    let previous: Step | undefined;
    afterRenderEffect(() => {
      const step = this.currentStep();
      const focused = this.document.activeElement;
      // The button that was pressed is hidden now, together with its step.
      if (step !== previous && previous?.element.contains(focused)) {
        step?.element.focus();
      }
      previous = step;
    });
  }

  next(): void {
    this.goTo(this.current() + 1);
  }

  previous(): void {
    this.goTo(this.current() - 1);
  }

  protected goTo(index: number): void {
    if (index >= 0 && index < this.steps().length) this.current.set(index);
  }
}
