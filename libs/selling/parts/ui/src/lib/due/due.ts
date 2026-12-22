import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge, BadgeTone } from '@marketplace/design-system/badge';

const DAY = 86_400_000;

/**
 * Until when a seller has to do something, such as answer or send a parcel. It
 * gets louder the closer it is: `<selling-due [at]="offer.expiresAt" />`.
 */
@Component({
  selector: 'selling-due',
  imports: [Badge, DatePipe, TextPipe],
  template: `<ds-badge [tone]="tone()">{{
    words() | text: { day: (at() | date) }
  }}</ds-badge>`,
  styles: `
    :host {
      display: inline-flex;
    }
  `,
})
export class Due {
  readonly at = input.required<string>();

  private readonly now = Date.now();
  private readonly left = computed(() => Date.parse(this.at()) - this.now);
  protected readonly tone = computed((): BadgeTone => {
    if (this.left() < 0) return 'danger';
    return this.left() < DAY ? 'warning' : 'neutral';
  });
  protected readonly words = computed(() => {
    if (this.left() < 0) return 'Late since {day}';
    return this.left() < DAY ? 'Within a day' : 'Until {day}';
  });
}
