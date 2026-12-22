import {
  Component,
  ElementRef,
  InjectionToken,
  Signal,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** What a step needs to know about the stepper it is in. */
export interface StepProgress {
  readonly currentStep: Signal<Step | undefined>;
}

export const STEP_PROGRESS = new InjectionToken<StepProgress>('STEP_PROGRESS');

@Component({
  selector: 'ds-step',
  template: '<ng-content />',
  styleUrl: './step.scss',
  host: {
    role: 'group',
    tabindex: '-1',
    '[id]': 'id',
    '[attr.aria-label]': 'label()',
    '[hidden]': '!isCurrent()',
  },
})
export class Step {
  private readonly progress = inject(STEP_PROGRESS);

  readonly label = input.required<string>();
  /** One line below the label, such as `Optional`. */
  readonly description = input<string>();
  /** Steps before the current one count as completed, unless this says otherwise. */
  readonly completed = input<boolean>();
  readonly invalid = input(false, { transform: booleanAttribute });

  readonly element: HTMLElement = inject(ElementRef).nativeElement;
  readonly id = inject(UniqueIds).next('ds-step');

  protected readonly isCurrent = computed(
    () => this.progress.currentStep() === this,
  );
}
