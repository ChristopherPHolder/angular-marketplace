import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  DeliveryPreferences,
  EmailRhythm,
  QuietHours,
} from '@marketplace/core/notifications/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Switch } from '@marketplace/design-system/switch';

/** Most people sleep then. */
const USUAL_NIGHT: QuietHours = { from: '22:00', until: '07:00' };

const RHYTHMS: readonly {
  readonly value: EmailRhythm;
  readonly label: string;
  readonly help: string;
}[] = [
  { value: 'at-once', label: 'One by one', help: 'As soon as it happens' },
  {
    value: 'daily',
    label: 'Once a day',
    help: 'Everything together, at eight in the morning',
  },
  {
    value: 'weekly',
    label: 'Once a week',
    help: 'Everything together, on Monday morning',
  },
];

/** When emails come, and in which hours nothing may ring. */
@Component({
  selector: 'account-delivery-times',
  imports: [FormField, Input, Radio, RadioOption, Switch, TextPipe],
  template: `
    <ds-radio
      [label]="'Emails' | text"
      [value]="preferences().emails"
      (valueChange)="chooseRhythm($event)"
    >
      @for (rhythm of rhythms; track rhythm.value) {
        <ds-radio-option
          [value]="rhythm.value"
          [description]="rhythm.help | text"
          >{{ rhythm.label | text }}</ds-radio-option
        >
      }
    </ds-radio>
    <div>
      <ds-switch
        labelFirst
        [checked]="!!quiet()"
        (checkedChange)="chosen.emit({ quiet: $event ? night : undefined })"
        >{{ 'Quiet hours' | text }}</ds-switch
      >
      <p>
        {{
          'Your phone stays silent, and what came in waits until you are up.'
            | text
        }}
      </p>
      @if (quiet(); as hours) {
        <div class="hours">
          <ds-form-field [label]="'From' | text">
            <input
              dsInput
              type="time"
              [required]="true"
              [value]="hours.from"
              (change)="move({ from: $any($event.target).value })"
            />
          </ds-form-field>
          <ds-form-field [label]="'Until' | text">
            <input
              dsInput
              type="time"
              [required]="true"
              [value]="hours.until"
              (change)="move({ until: $any($event.target).value })"
            />
          </ds-form-field>
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    p {
      margin: calc(var(--space) * 1) 0 calc(var(--space) * 3);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .hours {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(8rem, 12rem));
      gap: calc(var(--space) * 4);
    }
  `,
})
export class DeliveryTimes {
  readonly preferences = input.required<DeliveryPreferences>();
  readonly chosen = output<Partial<DeliveryPreferences>>();

  protected readonly rhythms = RHYTHMS;
  protected readonly night = USUAL_NIGHT;
  protected readonly quiet = computed(() => this.preferences().quiet);

  protected chooseRhythm(rhythm: string): void {
    this.chosen.emit({ emails: rhythm as EmailRhythm });
  }

  protected move(change: Partial<QuietHours>): void {
    const quiet = { ...USUAL_NIGHT, ...this.quiet(), ...change };
    // Somebody is still typing, or would never hear anything again.
    if (!quiet.from || !quiet.until || quiet.from === quiet.until) return;
    this.chosen.emit({ quiet });
  }
}
