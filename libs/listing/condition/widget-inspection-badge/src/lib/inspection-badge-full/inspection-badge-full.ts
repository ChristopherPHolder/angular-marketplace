import { Component, input } from '@angular/core';
import { DatePipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { InspectionBadgeCheck } from '../inspection-badge-check';

/** Everything that was checked, with who did it and what it means. */
@Component({
  selector: 'listing-inspection-badge-full',
  imports: [DatePipe, Icon],
  template: `<ul>
    @for (check of checks(); track check.name) {
      <li>
        <ds-icon name="shield" [size]="28" />
        <div>
          <strong>{{ check.name }}</strong>
          <p>{{ check.text }}</p>
          <small
            >{{ check.by }} ·
            <time [attr.datetime]="check.day">{{
              check.day | date
            }}</time></small
          >
        </div>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    li {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: calc(var(--space) * 3);
    }
    ds-icon {
      color: var(--color-success);
    }
    p {
      margin: 0;
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class InspectionBadgeFull {
  readonly checks = input.required<readonly InspectionBadgeCheck[]>();
}
