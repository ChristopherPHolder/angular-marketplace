import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Confirming } from '@marketplace/interactions/confirming';

export interface NextStep<Value extends string = string> {
  /** What it becomes, such as `accepted`. */
  readonly value: Value;
  /** What the button says: `Accept`. */
  readonly label: string;
  /** People may regret it, so it asks before it happens. */
  readonly isFinal?: boolean;
}

/** A button for everything that can be done next. The first one stands out. */
@Component({
  selector: 'core-next-steps',
  imports: [Button, Confirming, TextPipe],
  templateUrl: './next-steps.html',
  styleUrl: './next-steps.scss',
})
export class NextSteps<Value extends string = string> {
  readonly steps = input.required<readonly NextStep<Value>[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly chosen = output<Value>();

  protected readonly asking = signal<NextStep<Value> | undefined>(undefined);

  protected choose({ value }: NextStep<Value>): void {
    this.asking.set(undefined);
    this.chosen.emit(value);
  }
}
