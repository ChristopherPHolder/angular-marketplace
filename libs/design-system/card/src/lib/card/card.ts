import { booleanAttribute, Component, input } from '@angular/core';

export type CardVariant = 'outlined' | 'raised' | 'plain';
export type CardLayout = 'auto' | 'vertical' | 'horizontal';

/** A box for one thing: its picture, what it is and what to do with it. */
@Component({
  selector: 'ds-card',
  templateUrl: './card.html',
  styleUrl: './card.scss',
  host: {
    '[attr.data-variant]': 'variant()',
    '[attr.data-layout]': 'layout()',
    '[class.selected]': 'selected()',
    '[class.flush]': 'flush()',
  },
})
export class Card {
  readonly variant = input<CardVariant>('outlined');
  /** `auto` puts the picture beside the text when there is room. */
  readonly layout = input<CardLayout>('auto');
  /** Marks the chosen one of several. */
  readonly selected = input(false, { transform: booleanAttribute });
  /** Without space around the content, for a list or a map. */
  readonly flush = input(false, { transform: booleanAttribute });
}
