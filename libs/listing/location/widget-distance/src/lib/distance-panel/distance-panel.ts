import { Component, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Listing } from '@marketplace/entities/listing/model';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { DistanceAnswer } from '../distance-answer';
import { DistanceOptions } from '../distance-options';

/** A coloured box, for what people should check before they buy. */
@Component({
  selector: 'listing-distance-panel',
  imports: [Button, Icon, Input, TextPipe],
  template: `<form
      (submit)="$event.preventDefault(); asked.emit(field.value())"
    >
      <ds-icon name="help" [size]="28" />
      <label [attr.for]="id">{{ options().question | text }}</label>
      <input
        dsInput
        autocomplete="off"
        [attr.id]="id"
        #field
        [value]="answer()?.asked ?? ''"
      />
      <button dsButton>{{ 'Check' | text }}</button>
    </form>
    @if (answer(); as found) {
      <p class="answer" role="status" [class.good]="found.isGood">
        <ds-icon [name]="found.isGood ? 'success' : 'warning'" />
        <span
          ><strong>{{ found.text | text: { answer: found.asked } }}</strong>
          {{ found.note }}</span
        >
      </p>
    }`,
  styles: `
    :host {
      display: block;
      padding: calc(var(--space) * 6);
      border-radius: var(--radius);
      background: color-mix(
        in srgb,
        var(--color-primary) 8%,
        var(--color-surface)
      );
    }
    form {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
    }
    form ds-icon {
      color: var(--color-primary);
    }
    label {
      font: 600 1.125rem var(--font-heading);
    }
    input {
      inline-size: 100%;
    }
    .answer {
      display: flex;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 3) 0 0;
    }
    .answer ds-icon {
      flex: none;
      color: var(--color-warning);
    }
    .good ds-icon {
      color: var(--color-success);
    }
  `,
})
export class DistancePanel {
  readonly options = input.required<DistanceOptions>();
  readonly listing = input.required<Listing>();
  readonly answer = input.required<DistanceAnswer | undefined>();
  readonly asked = output<string>();

  protected readonly id = inject(UniqueIds).next('listing-distance');
}
