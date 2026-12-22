import { Component, booleanAttribute, inject, input } from '@angular/core';
import { SegmentedControl } from '../segmented-control/segmented-control';

/** One of the options of a `ds-segmented-control`. Its content is its name. */
@Component({
  selector: 'ds-segmented-option',
  template: `
    <label>
      <input
        type="radio"
        [name]="control.groupName()"
        [value]="value()"
        [disabled]="disabled() || control.disabled()"
        [checked]="control.value() === value()"
        [attr.aria-label]="label()"
        (change)="control.value.set(value())"
      />
      <span><ng-content /></span>
    </label>
  `,
  styleUrl: './segmented-option.scss',
})
export class SegmentedOption {
  readonly value = input.required<string>();
  /** Names the option when its content is just an icon. */
  readonly label = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly control = inject(SegmentedControl);
}
