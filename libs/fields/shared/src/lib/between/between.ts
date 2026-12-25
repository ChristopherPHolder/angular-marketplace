import { Component, computed, input, output } from '@angular/core';
import { RangeFilter } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';

/** The smallest and the largest number somebody is looking for. */
@Component({
  selector: 'field-between',
  imports: [Input, TextPipe],
  templateUrl: './between.html',
  styles: `
    :host {
      display: flex;
      align-items: end;
      gap: calc(var(--space) * 2);
    }
    label {
      flex: 1;
      min-inline-size: 0;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
    span {
      padding-block-end: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class Between {
  readonly from = input('From');
  readonly to = input('To');
  readonly unit = input<string>();
  readonly value = input.required<RangeFilter>();
  readonly chosen = output<RangeFilter | undefined>();

  protected readonly isReversed = computed(() => {
    const { min = -Infinity, max = Infinity } = this.value();
    return min > max;
  });

  protected limit(end: keyof RangeFilter, text: string): void {
    const range = { ...this.value(), [end]: text ? Number(text) : undefined };
    const isSet = range.min !== undefined || range.max !== undefined;
    this.chosen.emit(isSet ? range : undefined);
  }
}
