import { Component, computed, signal } from '@angular/core';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import {
  WhatYouGetOptions,
  readWhatYouGetOptions,
} from '../what-you-get-options';

/** What people get besides their pay. They mark what matters to them, and see what it adds up to. */
@Component({
  selector: 'company-site-what-you-get-widget',
  imports: [AmountPipe, CompanyTextPipe, Icon, Part, TextPipe],
  template: `<company-site-part [heading]="heading" [text]="options.text">
    <ul>
      @for (benefit of options.benefits; track benefit.name) {
        <li>
          <button
            type="button"
            [attr.aria-pressed]="chosen().has(benefit.name)"
            (click)="toggle(benefit.name)"
          >
            <span class="mark"><ds-icon name="check" [size]="18" /></span>
            <strong>{{ benefit.name | companyText }}</strong>
            @if (benefit.text) {
              <span>{{ benefit.text | companyText }}</span>
            }
            @if (benefit.worth) {
              <span class="worth"
                >{{ benefit.worth | amount: 'money' }}
                {{ 'a year' | text }}</span
              >
            }
          </button>
        </li>
      }
    </ul>
    <p role="status">
      @if (chosen().size) {
        @if (sum()) {
          <strong>{{ sum() | amount: 'money' }}</strong>
          {{ 'a year on top of your pay, for what matters to you.' | text }}
        } @else {
          {{ 'Nothing of that has a price. That is why it matters.' | text }}
        }
      }
    </p>
  </company-site-part>`,
  styleUrl: './what-you-get-widget.scss',
})
export class WhatYouGetWidget {
  private readonly widget = injectWidget<WhatYouGetOptions>();

  protected readonly options = readWhatYouGetOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly sum = computed(() =>
    this.options.benefits
      .filter(({ name }) => this.chosen().has(name))
      .reduce((sum, { worth = 0 }) => sum + worth, 0),
  );

  protected toggle(name: string): void {
    this.chosen.update((before) => {
      const after = new Set(before);
      if (!after.delete(name)) after.add(name);
      return after;
    });
  }
}
