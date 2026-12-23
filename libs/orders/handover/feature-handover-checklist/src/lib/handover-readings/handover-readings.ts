import { Component, computed, inject, model, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { HandoverReading, READINGS } from '@marketplace/orders/handover/util';

/** What the meters say on the day, so nobody argues about it later. */
@Component({
  selector: 'orders-handover-readings',
  imports: [Button, FormField, Icon, Input, Select, TextPipe],
  template: `<h2>{{ 'Readings' | text }}</h2>
    @if (readings().length) {
      <dl>
        @for (reading of readings(); track reading.label) {
          <div>
            <dt>{{ reading.label | text }}</dt>
            <dd>{{ reading.value }}</dd>
            <button
              dsButton
              variant="ghost"
              size="small"
              type="button"
              [attr.aria-label]="
                'Remove {name}' | text: { name: (reading.label | text) }
              "
              (click)="remove(reading)"
            >
              <ds-icon name="close" />
            </button>
          </div>
        }
      </dl>
    }
    @if (left().length) {
      <form (submit)="add($event)">
        <ds-form-field [label]="'What do you read?' | text">
          <select dsSelect [options]="left()" [(value)]="label"></select>
        </ds-form-field>
        <ds-form-field [label]="'It says' | text">
          <input dsInput autocomplete="off" [(value)]="value" />
        </ds-form-field>
        <button dsButton variant="secondary" type="submit">
          {{ 'Write it down' | text }}
        </button>
      </form>
    }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    dl {
      margin: 0 0 calc(var(--space) * 4);
    }
    div {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 3);
      padding-block: calc(var(--space) * 1);
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      flex: 1;
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }
    form {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: calc(var(--space) * 3);
    }
    ds-form-field {
      flex: 1 1 11rem;
    }
  `,
})
export class HandoverReadings {
  private readonly texts = inject(Texts);

  readonly readings = model.required<readonly HandoverReading[]>();

  protected readonly left = computed(() =>
    READINGS.filter(
      (name) => !this.readings().some(({ label }) => label === name),
    ).map((value) => ({ value, label: this.texts.text(value) })),
  );
  protected readonly label = signal(READINGS[0]);
  protected readonly value = signal('');

  protected add(event: Event): void {
    event.preventDefault();
    const value = this.value().trim();
    if (!value) return;
    this.readings.update((all) => [...all, { label: this.label(), value }]);
    this.value.set('');
    this.label.set(this.left()[0]?.value ?? '');
  }

  protected remove(reading: HandoverReading): void {
    this.readings.update((all) => all.filter((one) => one !== reading));
  }
}
