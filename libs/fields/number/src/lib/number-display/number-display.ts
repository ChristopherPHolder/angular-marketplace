import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { formatOf, readAs, readNumber } from '../number';
import { WrittenNumberPipe } from '../written-number-pipe';
import { YearsAgoPipe } from '../years-ago-pipe';

/** Number on the page of a listing. */
@Component({
  selector: 'field-number-display',
  imports: [WrittenNumberPipe, YearsAgoPipe],
  template: `
    {{ value() | writtenNumber: attribute() }}
    @if (year(); as year) {
      <span class="ago">({{ year | yearsAgo }})</span>
    } @else if (share() !== undefined) {
      <span class="bar" aria-hidden="true"
        ><span [style.inline-size.%]="share()"></span
      ></span>
    }
  `,
  styles: `
    .ago {
      color: var(--color-text-muted);
    }
    .bar {
      display: block;
      max-inline-size: 240px;
      block-size: 6px;
      margin-block-start: var(--space);
      border-radius: 3px;
      background: var(--color-border);
      overflow: hidden;
    }
    .bar span {
      display: block;
      block-size: 100%;
      background: var(--color-primary);
    }
  `,
})
export class NumberDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readNumber,
  });

  private readonly format = computed(() => formatOf(this.attribute().settings));
  protected readonly year = computed(() =>
    this.format() === 'year' ? readAs(this.value(), 'year') : undefined,
  );
  /** Growth can be more than 100% or less than nothing. A bar can't. */
  protected readonly share = computed(() => {
    const share = this.value();
    return this.format() === 'percent' &&
      share !== undefined &&
      share >= 0 &&
      share <= 100
      ? share
      : undefined;
  });
}
