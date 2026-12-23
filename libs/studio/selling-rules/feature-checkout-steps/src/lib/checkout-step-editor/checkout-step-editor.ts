import { Component, input, output } from '@angular/core';
import { CheckoutStep } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { DragHandle, DropPlace } from '@marketplace/design-system/drag-drop';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import {
  isNeeded,
  labelOf,
} from '@marketplace/studio/selling-rules/data-access';

/** One step of the checkout, with its questions to drag. */
@Component({
  selector: 'studio-checkout-step-editor',
  imports: [
    Button,
    Checkbox,
    DragHandle,
    DropPlace,
    FormField,
    Icon,
    Input,
    TextPipe,
  ],
  templateUrl: './checkout-step-editor.html',
  styleUrl: './checkout-step-editor.scss',
})
export class CheckoutStepEditor {
  protected readonly labelOf = labelOf;
  protected readonly isNeeded = isNeeded;
  readonly step = input.required<CheckoutStep>();
  /** Counts from zero. */
  readonly number = input.required<number>();
  readonly isFirst = input(false);
  readonly isOnly = input(false);
  readonly locked = input(false);
  readonly changed = output<CheckoutStep>();
  /** One place up. */
  readonly raised = output<void>();
  readonly removed = output<void>();

  protected rename(name: string): void {
    if (name.trim()) this.changed.emit({ ...this.step(), name: name.trim() });
  }

  protected require(question: string, required: boolean): void {
    const asks = this.step().asks.map((one) =>
      one.name === question ? { ...one, required } : one,
    );
    this.changed.emit({ ...this.step(), asks });
  }
}
