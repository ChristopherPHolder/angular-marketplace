import {
  booleanAttribute,
  Component,
  ElementRef,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';

/** Yes or no. Its label is the content, and can be pressed too. */
@Component({
  selector: 'ds-checkbox',
  templateUrl: './checkbox.html',
  styleUrl: './checkbox.scss',
})
export class Checkbox implements FormCheckboxControl {
  readonly checked = model(false);
  /** Some, but not all of what it stands for. Ends with the next press. */
  readonly indeterminate = model(false);
  /** A quieter line under the label. */
  readonly hint = input('');
  /** Names it where there is no content to do so, such as in a table. */
  readonly label = input('');

  readonly name = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();

  private readonly box =
    viewChild.required<ElementRef<HTMLInputElement>>('box');

  focus(options?: FocusOptions): void {
    this.box().nativeElement.focus(options);
  }

  protected change(): void {
    this.indeterminate.set(false);
    this.checked.set(this.box().nativeElement.checked);
  }
}
