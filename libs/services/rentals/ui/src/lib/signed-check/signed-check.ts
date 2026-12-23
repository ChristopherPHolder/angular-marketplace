import { Component, input } from '@angular/core';
import { TextPipe, TimePipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { HandoverCheck } from '@marketplace/services/rentals/util';

/** What both signed: when, and what they saw. */
@Component({
  selector: 'services-signed-check',
  imports: [Icon, TextPipe, TimePipe],
  template: `
    <ds-icon name="check" [size]="20" />
    <div>
      <p>
        {{ 'Signed by both' | text }},
        {{ check().at | time: 'with-day' }}
        @if (check().pictures; as count) {
          · {{ '{count} pictures' | text: { count } }}
        }
      </p>
      @if (check().marks.length) {
        <ul>
          @for (mark of check().marks; track mark.point) {
            <li>
              <strong>{{ mark.point | text }}:</strong> {{ mark.note }}
            </li>
          }
        </ul>
      } @else {
        <p>{{ 'Everything was fine.' | text }}</p>
      }
    </div>
  `,
  styles: `
    :host {
      display: flex;
      gap: calc(var(--space) * 3);
    }

    ds-icon {
      flex: none;
      color: var(--color-success);
    }

    p {
      margin: 0;
    }

    ul {
      margin: calc(var(--space) * 2) 0 0;
      padding-inline-start: 1.25rem;
    }
  `,
})
export class SignedCheck {
  readonly check = input.required<HandoverCheck>();
}
