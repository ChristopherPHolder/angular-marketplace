import { Component, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Listing } from '@marketplace/entities/listing/model';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { DistanceAnswer } from '../distance-answer';
import { DistanceOptions } from '../distance-options';

/** Question, field and button beside each other. */
@Component({
  selector: 'listing-distance-one-line',
  imports: [Button, Icon, Input, TextPipe],
  template: `<form
      (submit)="$event.preventDefault(); asked.emit(field.value())"
    >
      <label [attr.for]="id">{{ options().question | text }}</label>
      <input
        dsInput
        autocomplete="off"
        [attr.id]="id"
        #field
        [value]="answer()?.asked ?? ''"
      />
      <button
        dsButton
        iconOnly
        variant="ghost"
        [attr.aria-label]="'Check' | text"
      >
        <ds-icon name="arrow-right" />
      </button>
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
    form {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      padding-block: calc(var(--space) * 2);
      border-block: 1px solid var(--color-border);
    }
    label {
      font-weight: 600;
    }
    input {
      flex: 1 1 10rem;
      border: 0;
      background: none;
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
export class DistanceOneLine {
  readonly options = input.required<DistanceOptions>();
  readonly listing = input.required<Listing>();
  readonly answer = input.required<DistanceAnswer | undefined>();
  readonly asked = output<string>();

  protected readonly id = inject(UniqueIds).next('listing-distance');
}
