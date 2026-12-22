import { booleanAttribute, Component, input } from '@angular/core';

export type BadgeTone =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger';
export type BadgeVariant = 'soft' | 'solid' | 'outline';

/** A word or two that says what state something is in. */
@Component({
  selector: 'ds-badge',
  template: `
    @if (dot()) {
      <span class="dot" [class.pulse]="live()" aria-hidden="true"></span>
    }
    <ng-content />
  `,
  styleUrl: './badge.scss',
  host: {
    '[attr.data-tone]': 'tone()',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
  },
})
export class Badge {
  readonly tone = input<BadgeTone>('neutral');
  readonly variant = input<BadgeVariant>('soft');
  readonly size = input<'small' | 'medium'>('medium');
  /** A dot in front, so the tone isn't the only sign. */
  readonly dot = input(false, { transform: booleanAttribute });
  /** Makes the dot beat, for things that happen right now. */
  readonly live = input(false, { transform: booleanAttribute });
}
