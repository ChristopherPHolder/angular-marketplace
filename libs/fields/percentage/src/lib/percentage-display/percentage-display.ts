import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readPercentage } from '../percentage';
import { PercentagePipe } from '../percentage-pipe';

/** Percentage on the page of a listing. */
@Component({
  selector: 'field-percentage-display',
  imports: [PercentagePipe],
  template: `
    {{ value() | percentage }}
    @if (share() !== undefined) {
      <span class="bar" aria-hidden="true"
        ><span [style.inline-size.%]="share()"></span
      ></span>
    }
  `,
  styles: `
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
export class PercentageDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readPercentage,
  });

  /** Growth can be more than 100% or less than nothing. A bar can't. */
  protected readonly share = computed(() => {
    const share = this.value();
    return share !== undefined && share >= 0 && share <= 100
      ? share
      : undefined;
  });
}
