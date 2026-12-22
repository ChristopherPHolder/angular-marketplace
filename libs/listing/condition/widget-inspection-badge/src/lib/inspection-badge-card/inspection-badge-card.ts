import { Component, input } from '@angular/core';
import { DatePipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { InspectionBadgeCheck } from '../inspection-badge-check';

/** The most important one, explained in a box. */
@Component({
  selector: 'listing-inspection-badge-card',
  imports: [DatePipe, Icon],
  template: `@let check = checks()[0];
    <div class="card">
      <ds-icon name="shield" [size]="44" />
      <h3>{{ check.name }}</h3>
      <p>{{ check.text }}</p>
      <small
        >{{ check.by }} ·
        <time [attr.datetime]="check.day">{{ check.day | date }}</time></small
      >
    </div>`,
  styles: `
    .card {
      display: grid;
      gap: calc(var(--space) * 2);
      max-inline-size: 26rem;
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      border-block-start: 4px solid var(--color-success);
    }
    ds-icon {
      color: var(--color-success);
    }
    h3,
    p {
      margin: 0;
    }
    h3 {
      font: 600 1.25rem var(--font-heading);
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class InspectionBadgeCard {
  readonly checks = input.required<readonly InspectionBadgeCheck[]>();
}
