import { booleanAttribute, Component, input, model } from '@angular/core';

export type BannerTone = 'neutral' | 'primary' | 'warning' | 'danger';

/** A strip across the whole page, for news that concerns everyone. */
@Component({
  selector: 'ds-banner',
  templateUrl: './banner.html',
  styleUrl: './banner.scss',
  host: {
    '[attr.data-tone]': 'tone()',
    '[class.sticky]': 'sticky()',
  },
})
export class Banner {
  /** Names it for screen readers, which can jump to it. */
  readonly label = input.required<string>();
  readonly tone = input<BannerTone>('primary');
  /** Stays in sight while the page scrolls. */
  readonly sticky = input(false, { transform: booleanAttribute });
  /** Names the button that closes it. Without it there is no such button. */
  readonly closeLabel = input('');
  readonly open = model(true);
}
