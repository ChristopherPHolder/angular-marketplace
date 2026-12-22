import {
  Component,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { FieldOption } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { DragList } from '@marketplace/design-system/drag-list';

/**
 * Puts options in order, the best one first. Until somebody moves one there is
 * no answer: the order they came in isn't what people think.
 */
@Component({
  selector: 'core-ranking-control',
  imports: [DragList, TextPipe],
  template: `
    <ds-drag-list
      [items]="order()"
      [label]="label()"
      [handleLabel]="handleLabel"
      [placeText]="placeText"
      [help]="'Press Space to lift it, then the arrow keys' | text"
      (itemsChange)="value.set($event)"
      (focusout)="touch.emit()"
    >
      <ng-template let-value let-index="index">
        <span class="place">{{ index + 1 }}</span>
        {{ nameOf(value) | text }}
      </ng-template>
    </ds-drag-list>
    @if (!value().length) {
      <button type="button" (click)="value.set(order())">
        {{ 'This order is right' | text }}
      </button>
    }
  `,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space, 4px) * 2);
      inline-size: 100%;
    }
    ds-drag-list {
      inline-size: 100%;
    }
    .place {
      display: inline-block;
      min-inline-size: 1.5rem;
      color: var(--color-text-muted);
      font-variant-numeric: tabular-nums;
    }
    button {
      min-block-size: 44px;
      padding-inline: calc(var(--space, 4px) * 3);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: none;
      color: inherit;
      cursor: pointer;
      font: inherit;
    }
  `,
})
export class RankingControl implements FormValueControl<readonly string[]> {
  private readonly texts = inject(Texts);

  readonly label = input.required<string>();
  readonly options = input.required<readonly FieldOption[]>();
  readonly value = model<readonly string[]>([]);
  readonly touch = output<void>();

  protected readonly order = computed(() =>
    this.value().length
      ? this.value()
      : this.options().map(({ value }) => value),
  );

  protected readonly handleLabel = (value: string) =>
    this.texts.text('Move {what}', { what: this.nameOf(value) });
  protected readonly placeText = (
    value: string,
    place: number,
    total: number,
  ) =>
    this.texts.text('{what}, {place} of {total}', {
      what: this.nameOf(value),
      place,
      total,
    });

  protected nameOf(value: string): string {
    return (
      this.options().find((option) => option.value === value)?.label ?? value
    );
  }
}
