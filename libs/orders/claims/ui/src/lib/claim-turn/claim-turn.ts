import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Claim } from '@marketplace/entities/claim/model';
import { turnOf } from '@marketplace/orders/claims/util';

/** Who has to do something with a claim now, and until when. Buttons go inside. */
@Component({
  selector: 'orders-claim-turn',
  imports: [Alert, DatePipe, TextPipe],
  template: `<ds-alert [tone]="turn().tone">
    <p>
      {{ turn().text | text }}
      @if (turn().until; as day) {
        <strong>{{ 'Until {day}' | text: { day: day | date: 'long' } }}</strong>
      }
    </p>
    <ng-content />
  </ds-alert>`,
  styles: `
    p {
      margin: 0;
    }
  `,
})
export class ClaimTurn {
  readonly claim = input.required<Claim>();

  protected readonly turn = computed(() => turnOf(this.claim()));
}
