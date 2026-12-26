import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { NextStep } from '@marketplace/core/processes/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Confirming } from '@marketplace/interactions/confirming';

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
  /** For steps that nobody waits for, like those next to every entry of a list. */
  readonly quiet = input(false, { transform: booleanAttribute });
  readonly chosen = output<Value>();

  protected readonly asking = signal<NextStep<Value> | undefined>(undefined);

  protected choose({ value }: NextStep<Value>): void {
    this.asking.set(undefined);
    this.chosen.emit(value);
  }
}
