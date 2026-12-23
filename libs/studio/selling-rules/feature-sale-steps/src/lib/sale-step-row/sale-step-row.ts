import { Component, input, output } from '@angular/core';
import { Deadline } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { NumberSetting } from '@marketplace/studio/markets/ui';
import { SaleStep } from '@marketplace/studio/selling-rules/data-access';

const USUAL_DAYS = 3;

/** A state in which a sale can stand still, and what happens then. */
@Component({
  selector: 'studio-sale-step-row',
  imports: [FormField, NumberSetting, Select, TextPipe],
  templateUrl: './sale-step-row.html',
  styleUrl: './sale-step-row.scss',
})
export class SaleStepRow {
  readonly step = input.required<SaleStep>();
  /** The state after it. */
  readonly next = input.required<string>();
  readonly locked = input(false);
  /** Nothing, when it waits for as long as it takes. */
  readonly changed = output<Deadline | undefined>();

  protected choose(then: string): void {
    const days = this.step().deadline?.days ?? USUAL_DAYS;
    this.changed.emit(
      then === 'wait' ? undefined : { days, then: then as Deadline['then'] },
    );
  }

  /** An empty field is somebody still typing. */
  protected wait(days: number | undefined): void {
    const { deadline } = this.step();
    if (deadline && days) this.changed.emit({ ...deadline, days });
  }
}
