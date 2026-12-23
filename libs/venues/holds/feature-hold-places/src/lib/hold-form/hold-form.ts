import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  PLACE_HOLD_REASON_OPTIONS,
  PlaceHold,
  PlaceHoldReason,
} from '@marketplace/entities/venue-event/model';
import { HoldFacts } from '@marketplace/venues/holds/util';

/** A hold ends at the end of its last day. */
const LAST_MINUTE = 'T23:59:00.000Z';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'name',
      label: 'For whom',
      type: 'text',
      required: true,
      max: 80,
    },
    {
      name: 'reason',
      label: 'Why',
      type: 'choice',
      required: true,
      options: PLACE_HOLD_REASON_OPTIONS.map(({ value, label }) => ({
        value,
        label,
      })),
    },
    {
      name: 'until',
      label: 'Until when',
      type: 'date',
      help: 'After that day everybody can buy them. Without a day they stay held.',
    },
    { name: 'note', label: 'Note', type: 'long-text', max: 300 },
  ],
};

/** Says who places are kept for, and until when. */
@Component({
  selector: 'venues-hold-form',
  imports: [SchemaForm],
  template: `
    <core-schema-form
      [schema]="schema"
      [value]="start()"
      [submitLabel]="submitLabel()"
      [busy]="busy()"
      (submitted)="submit($event)"
    />
  `,
})
export class HoldForm {
  readonly hold = input<PlaceHold>();
  /** Already in the language of the market. */
  readonly submitLabel = input.required<string>();
  readonly busy = input(false);
  readonly submitted = output<HoldFacts>();

  protected readonly schema = SCHEMA;
  protected readonly start = computed((): FormValues => {
    const {
      name = '',
      reason = 'guests',
      until,
      note = '',
    } = this.hold() ?? {};
    return { name, reason, until: until?.slice(0, 10) ?? '', note };
  });

  protected submit({ name, reason, until, note }: FormValues): void {
    this.submitted.emit({
      name: String(name).trim(),
      reason: reason as PlaceHoldReason,
      ...(until ? { until: `${until}${LAST_MINUTE}` } : {}),
      ...(note ? { note: String(note) } : {}),
    });
  }
}
