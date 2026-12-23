import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import {
  DeliveryPreferences,
  driverReads,
} from '@marketplace/orders/delivery/util';

/** The label as the driver sees it, while somebody still changes it. */
@Component({
  selector: 'orders-driver-label',
  imports: [TextPipe],
  template: `<h2>{{ 'What the driver reads' | text }}</h2>
    <div class="label" aria-live="polite">
      <strong>{{ name() }}</strong>
      <p>{{ words() | text: { where: preferences().where } }}</p>
      @if (preferences().note) {
        <p>{{ preferences().note }}</p>
      }
    </div>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1rem / 1.3 var(--font-heading);
    }
    .label {
      padding: calc(var(--space) * 5);
      border: 2px dashed var(--color-border);
      border-radius: var(--radius);
      overflow-wrap: anywhere;
    }
    p {
      margin: calc(var(--space) * 2) 0 0;
    }
  `,
})
export class DriverLabel {
  readonly preferences = input.required<DeliveryPreferences>();

  private readonly session = inject(Session);
  protected readonly name = computed(() => this.session.user()?.name);
  protected readonly words = computed(() => driverReads(this.preferences()));
}
