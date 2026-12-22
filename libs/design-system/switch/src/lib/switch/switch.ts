import {
  Component,
  ElementRef,
  booleanAttribute,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import type { FormCheckboxControl } from '@angular/forms/signals';

/**
 * Something that is on or off, and changes right away. Its content is its label;
 * without content, `label` names it.
 */
@Component({
  selector: 'ds-switch',
  template: `
    <label>
      <input
        #control
        type="checkbox"
        role="switch"
        [name]="name()"
        [checked]="checked()"
        [disabled]="disabled()"
        [required]="required()"
        [attr.aria-label]="label()"
        [attr.aria-invalid]="invalid() || null"
        (change)="checked.set(control.checked)"
        (blur)="touch.emit()"
      />
      <span class="text"><ng-content /></span>
    </label>
  `,
  styleUrl: './switch.scss',
  host: { '[class.label-first]': 'labelFirst()' },
})
export class Switch implements FormCheckboxControl {
  readonly checked = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly name = input('');
  readonly label = input<string>();
  /** The label at the start and the switch at the end, as in a list of settings. */
  readonly labelFirst = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();

  private readonly control =
    viewChild.required<ElementRef<HTMLInputElement>>('control');

  focus(options?: FocusOptions): void {
    this.control().nativeElement.focus(options);
  }
}
