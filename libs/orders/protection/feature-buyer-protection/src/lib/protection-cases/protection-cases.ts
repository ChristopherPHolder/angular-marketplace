import { Component, computed, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { PROTECTION_CASES } from '../protection-cases';

/** Pick what happened, and read what we do about it. */
@Component({
  selector: 'orders-protection-cases',
  imports: [Button, MarketLink, Radio, RadioOption, TextPipe],
  template: `<h2>{{ 'What happened?' | text }}</h2>
    <div class="sides">
      <ds-radio
        appearance="card"
        [label]="'What happened?' | text"
        [(value)]="chosen"
      >
        @for (one of cases; track one.id) {
          <ds-radio-option [value]="one.id">{{
            one.name | text
          }}</ds-radio-option>
        }
      </ds-radio>
      <div class="answer" aria-live="polite">
        @if (answer(); as one) {
          <dl>
            <dt>{{ 'What you get' | text }}</dt>
            <dd>{{ one.get | text }}</dd>
            <dt>{{ 'You have time' | text }}</dt>
            <dd>{{ one.until | text }}</dd>
            <dt>{{ 'What we need' | text }}</dt>
            <dd>{{ one.bring | text }}</dd>
          </dl>
          @if (canAct()) {
            <a dsButton [coreMarketLink]="one.path">{{ one.action | text }}</a>
          }
        }
      </div>
    </div>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
    .sides {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    .answer {
      padding: calc(var(--space) * 5);
      border-radius: var(--radius);
      background: color-mix(in srgb, var(--color-primary) 7%, transparent);
    }
    dl {
      margin: 0 0 calc(var(--space) * 4);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0 0 calc(var(--space) * 3);
      font-weight: 600;
      text-wrap: pretty;
    }
    @container (inline-size > 44rem) {
      .sides {
        grid-template-columns: 1fr 1fr;
        align-items: start;
      }
    }
  `,
})
export class ProtectionCases {
  private readonly modules = inject(Modules);

  protected readonly cases = PROTECTION_CASES;
  protected readonly chosen = signal(PROTECTION_CASES[0].id);
  protected readonly answer = computed(() =>
    PROTECTION_CASES.find(({ id }) => id === this.chosen()),
  );
  protected readonly canAct = computed(() => {
    const module = this.answer()?.module;
    return module !== undefined && this.modules.isOn(module);
  });
}
