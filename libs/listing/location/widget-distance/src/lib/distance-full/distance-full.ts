import { Component, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Listing } from '@marketplace/entities/listing/model';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { DistanceAnswer } from '../distance-answer';
import { DistanceOptions } from '../distance-options';

/** A question with a wide field, and the answer below it. */
@Component({
  selector: 'listing-distance-full',
  imports: [Button, Icon, Input, TextPipe],
  template: `<form
      (submit)="$event.preventDefault(); asked.emit(field.value())"
    >
      <label [attr.for]="id">{{ options().question | text }}</label>
      <div class="line">
        <input
          dsInput
          autocomplete="off"
          [attr.id]="id"
          #field
          [value]="answer()?.asked ?? ''"
        /><button dsButton>{{ 'Check' | text }}</button>
      </div>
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
    label {
      display: block;
      margin-block-end: calc(var(--space) * 2);
    }
    .line {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    input {
      flex: 1 1 14rem;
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
export class DistanceFull {
  readonly options = input.required<DistanceOptions>();
  readonly listing = input.required<Listing>();
  readonly answer = input.required<DistanceAnswer | undefined>();
  readonly asked = output<string>();

  protected readonly id = inject(UniqueIds).next('listing-distance');
}
