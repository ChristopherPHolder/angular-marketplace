import { Component, input } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { OfferedPlan, partsOfPlan } from '../offered-plan';

/** A box for each, the one most people take a little larger. */
@Component({
  selector: 'core-plan-columns',
  imports: [AmountPipe, Badge, Button, Icon, MarketLink, TextPipe],
  templateUrl: './plan-columns.html',
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      gap: calc(var(--space) * 2);
      padding-block: calc(var(--space) / 2);
    }
    li ds-icon {
      flex: none;
      color: var(--color-success);
    }
    .plans {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
      gap: calc(var(--space) * 4);
      align-items: center;
    }
    article {
      display: grid;
      align-content: start;
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    .best {
      border-color: var(--color-primary);
      padding-block: calc(var(--space) * 8);
      box-shadow: var(--shadow);
    }
    ds-badge {
      justify-self: start;
    }
    h3 {
      margin: calc(var(--space) * 2) 0 0;
      font: 600 1.25rem var(--font-heading);
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
    .price {
      margin: calc(var(--space) * 2) 0;
      font: 700 1.75rem / 1.2 var(--font-heading);
    }
    .price small {
      color: var(--color-text-muted);
      font: 400 0.875rem var(--font-body);
    }
    ul {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class PlanColumns {
  readonly plans = input.required<readonly OfferedPlan[]>();
  /** What the price is for, such as “a month”. */
  readonly per = input.required<string>();
  /** What the button says. */
  readonly action = input.required<string>();
  /** The place of the one that stands out, counted from zero. */
  readonly best = input(1);

  protected readonly partsOf = partsOfPlan;
}
