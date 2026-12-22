import { Component, input } from '@angular/core';
import { DatePipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { InspectionBadgeCheck } from '../inspection-badge-check';

/** Round, like a stamp on a certificate. */
@Component({
  selector: 'listing-inspection-badge-seal',
  imports: [DatePipe, Icon],
  template: `@let check = checks()[0];
    <div class="seal">
      <ds-icon name="shield" [size]="36" />
      <strong>{{ check.name }}</strong>
      <small
        ><time [attr.datetime]="check.day">{{ check.day | date }}</time></small
      >
    </div>`,
  styles: `
    .seal {
      display: grid;
      place-content: center;
      justify-items: center;
      gap: var(--space);
      inline-size: 10rem;
      aspect-ratio: 1;
      padding: calc(var(--space) * 4);
      border: 3px double var(--color-success);
      border-radius: 50%;
      color: var(--color-success);
      text-align: center;
      rotate: -6deg;
    }
    strong {
      font-size: 0.875rem;
      line-height: 1.2;
    }
  `,
})
export class InspectionBadgeSeal {
  readonly checks = input.required<readonly InspectionBadgeCheck[]>();
}
