import { Component, input, output } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { ProcessMove, ProgressStep } from '@marketplace/core/processes/util';
import { Button } from '@marketplace/design-system/button';

/** Where a sale, booking or claim is, with buttons for what somebody can do next. */
@Component({
  selector: 'core-process-progress',
  imports: [Button, DatePipe, TextPipe],
  templateUrl: './process-progress.html',
  styleUrl: './process-progress.scss',
})
export class ProcessProgress {
  /** From `Processes.steps()`. */
  readonly steps = input.required<readonly ProgressStep[]>();
  /** From `Processes.moves()`. */
  readonly moves = input<readonly ProcessMove[]>([]);
  /** The name of the move being done. The buttons wait for it. */
  readonly busyWith = input<string>();
  readonly move = output<ProcessMove>();

  protected choose(move: ProcessMove): void {
    if (!this.busyWith()) this.move.emit(move);
  }
}
