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

export interface BulkStep<Value extends string = string> {
  /** What they become, such as `accepted`. */
  readonly value: Value;
  /** What the button says: `Accept`. */
  readonly label: string;
  /** How many of the chosen ones can take it. */
  readonly count: number;
}

/** What can be done with everything that is chosen. Stays in sight while scrolling. */
@Component({
  selector: 'core-bulk-actions',
  imports: [Button, Confirming, TextPipe],
  templateUrl: './bulk-actions.html',
  styleUrl: './bulk-actions.scss',
})
export class BulkActions<Value extends string = string> {
  /** How many are chosen. */
  readonly count = input.required<number>();
  readonly steps = input<readonly BulkStep<Value>[]>([]);
  /** Not for what nobody may delete, such as an order. */
  readonly canRemove = input(true);
  readonly busy = input(false, { transform: booleanAttribute });
  readonly moved = output<Value>();
  readonly removed = output();
  readonly cleared = output();

  protected readonly isAsking = signal(false);

  protected remove(): void {
    this.isAsking.set(false);
    this.removed.emit();
  }
}
