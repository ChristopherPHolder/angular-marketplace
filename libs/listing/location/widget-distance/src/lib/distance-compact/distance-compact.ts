import { Component, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Listing } from '@marketplace/entities/listing/model';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { DistanceAnswer } from '../distance-answer';
import { DistanceOptions } from '../distance-options';

/** Folded away until somebody wants to know. */
@Component({
  selector: 'listing-distance-compact',
  imports: [Button, Icon, Input, TextPipe],
  template: `<details>
    <summary>{{ options().question | text }}</summary>
    <form (submit)="$event.preventDefault(); asked.emit(field.value())">
      <input
        [attr.aria-label]="options().question | text"
        dsInput
        autocomplete="off"
        [attr.id]="id"
        #field
        [value]="answer()?.asked ?? ''"
      /><button dsButton>{{ 'Check' | text }}</button>
    </form>
    @if (answer(); as found) {
      <p class="answer" role="status" [class.good]="found.isGood">
        <ds-icon [name]="found.isGood ? 'success' : 'warning'" />
        <span
          ><strong>{{ found.text | text: { answer: found.asked } }}</strong>
          {{ found.note }}</span
        >
      </p>
    }
  </details>`,
  styles: `
    summary {
      cursor: pointer;
      font-weight: 600;
    }
    form {
      display: flex;
      gap: calc(var(--space) * 2);
      margin-block-start: calc(var(--space) * 3);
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
export class DistanceCompact {
  readonly options = input.required<DistanceOptions>();
  readonly listing = input.required<Listing>();
  readonly answer = input.required<DistanceAnswer | undefined>();
  readonly asked = output<string>();

  protected readonly id = inject(UniqueIds).next('listing-distance');
}
