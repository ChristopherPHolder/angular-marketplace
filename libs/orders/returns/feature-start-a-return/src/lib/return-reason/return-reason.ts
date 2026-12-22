import { Component, computed, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { ClaimReason } from '@marketplace/entities/claim/model';

/** In the words of whoever sends it back. */
const REASONS = [
  {
    value: 'changed-mind',
    label: 'I don’t want it after all',
    description: 'You pay for sending it back.',
  },
  {
    value: 'not-as-described',
    label: 'It isn’t what the listing said',
    description: 'The seller pays for the way back. Add photos, please.',
  },
  {
    value: 'damaged',
    label: 'It is broken, or it broke on the way',
    description: 'The seller pays for the way back. Add photos, please.',
  },
] as const satisfies readonly {
  readonly value: ClaimReason;
  readonly label: string;
  readonly description: string;
}[];

/** Why something goes back. It decides who pays for the way. */
@Component({
  selector: 'orders-return-reason',
  imports: [Radio, RadioOption, TextPipe],
  template: `<ds-radio
    appearance="card"
    [label]="'Why do you send it back?' | text"
    [invalid]="invalid()"
    [value]="chosen()"
    (valueChange)="choose($event)"
  >
    @for (reason of reasons; track reason.value) {
      <ds-radio-option
        [value]="reason.value"
        [description]="reason.description | text"
        >{{ reason.label | text }}</ds-radio-option
      >
    }
  </ds-radio>`,
})
export class ReturnReason {
  readonly reason = model<ClaimReason>();
  readonly invalid = input(false);

  protected readonly reasons = REASONS;
  protected readonly chosen = computed(() => this.reason() ?? '');

  protected choose(value: string): void {
    this.reason.set(REASONS.find((reason) => reason.value === value)?.value);
  }
}
