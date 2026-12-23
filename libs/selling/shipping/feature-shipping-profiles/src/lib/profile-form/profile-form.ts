import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { RegionTerms } from '@marketplace/selling/editor/ui';
import {
  ShippingProfile,
  profileProblem,
} from '@marketplace/selling/shipping/util';
import { WhatBuyersPay } from '../what-buyers-pay/what-buyers-pay';

/** One way to send things. Next to it, what it means for buyers. */
@Component({
  selector: 'selling-profile-form',
  imports: [
    Alert,
    Button,
    FormField,
    Input,
    RegionTerms,
    TextPipe,
    WhatBuyersPay,
  ],
  template: `@let shown = draft();
    <form (submit)="save($event)">
      <div class="basics">
        <ds-form-field [label]="'Name' | text">
          <input
            dsInput
            maxlength="60"
            [value]="shown.name"
            (input)="change({ name: read($event) })"
          />
        </ds-form-field>
        <ds-form-field
          [label]="'Days until it leaves' | text"
          [help]="'0 when it leaves on the same day' | text"
        >
          <input
            dsInput
            type="number"
            inputmode="numeric"
            min="0"
            max="30"
            [value]="'' + shown.readyInDays"
            (input)="change({ readyInDays: Math.round(+read($event)) })"
          />
        </ds-form-field>
        <ds-form-field
          [label]="'Free from an order of' | text"
          [note]="currency"
          [help]="'Leave it empty when shipping is never free' | text"
        >
          <input
            dsInput
            type="number"
            inputmode="decimal"
            min="0"
            step="any"
            [value]="'' + (shown.freeFrom ?? '')"
            (input)="change({ freeFrom: +read($event) || undefined })"
          />
        </ds-form-field>
      </div>
      <fieldset>
        <legend>{{ 'Where it goes, and what that costs' | text }}</legend>
        <selling-region-terms
          [terms]="shown.regions"
          (changed)="change({ regions: $event })"
        />
      </fieldset>
      <selling-what-buyers-pay [profile]="shown" />
      @if (mistake() ?? problem(); as problem) {
        <ds-alert tone="danger">{{ problem | text }}</ds-alert>
      }
      <div class="do">
        <button dsButton type="submit" [loading]="busy()">
          {{ 'Save' | text }}
        </button>
        <button dsButton variant="ghost" type="button" (click)="closed.emit()">
          {{ 'Cancel' | text }}
        </button>
      </div>
    </form>`,
  styles: `
    form {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    .basics {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
      gap: calc(var(--space) * 4);
    }
    fieldset {
      min-inline-size: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend {
      padding: 0;
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    .do {
      display: flex;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class ProfileForm {
  protected readonly currency = inject(MarketStore).configuration().currency;
  protected readonly Math = Math;

  readonly profile = input.required<ShippingProfile>();
  readonly others = input<readonly ShippingProfile[]>([]);
  readonly busy = input(false, { transform: booleanAttribute });
  readonly problem = input<string>();
  readonly saved = output<ShippingProfile>();
  readonly closed = output();

  protected readonly draft = linkedSignal(() => this.profile());
  private readonly wasSent = signal(false);
  protected readonly mistake = computed(() =>
    this.wasSent() ? profileProblem(this.draft(), this.others()) : undefined,
  );

  protected read(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected change(changes: Partial<ShippingProfile>): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
  }

  protected save(event: Event): void {
    event.preventDefault();
    this.wasSent.set(true);
    if (this.mistake()) return;
    const { name, ...others } = this.draft();
    this.saved.emit({ ...others, name: name.trim() });
  }
}
