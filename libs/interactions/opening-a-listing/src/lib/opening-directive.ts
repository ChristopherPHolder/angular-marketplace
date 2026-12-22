import {
  Directive,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  Opening,
  OpeningChoice,
  choiceFor,
  openingAListing,
  openingOf,
} from './opening';

/**
 * For the link of a card. Give it a real `href` and no `routerLink`: it works
 * before the app has started, can be copied, and opens in a new tab. All other
 * ways to open are up to whoever listens to `opened`.
 */
@Directive({
  selector: 'a[interactionOpening]',
  exportAs: 'interactionOpening',
  host: {
    '[attr.target]': "choice() === 'new-tab' ? '_blank' : null",
    '[attr.rel]': "choice() === 'new-tab' ? 'noopener' : null",
    '[attr.aria-haspopup]': "opensOnTop() ? 'dialog' : null",
    '[attr.aria-expanded]':
      "choice() === 'expand-in-place' ? expanded() : null",
    '(click)': 'open($event)',
  },
})
export class OpeningDirective {
  private readonly interactions = inject(Interactions);

  /** Overrules what the market chose, for this link only. */
  readonly given = input<OpeningChoice | ''>('', {
    alias: 'interactionOpening',
  });
  readonly screen = input<'phone' | 'desktop'>('desktop');
  /** For `expand-in-place`: whether the details show right now. */
  readonly expanded = input(false, { transform: booleanAttribute });

  /** Never `new-tab`, because then the browser has done it already. */
  readonly opened = output<Exclude<Opening, 'new-tab'>>();

  /** To tell people beforehand, such as with an icon for a new tab. */
  readonly choice = computed(() =>
    choiceFor(
      this.screen(),
      this.given() || this.interactions.choice(openingAListing),
    ),
  );

  protected readonly opensOnTop = computed(() =>
    ['quick-view', 'side-panel'].includes(this.choice()),
  );

  protected open(event: MouseEvent): void {
    // A button on the card, such as "save", has dealt with this click.
    if (event.defaultPrevented) return;
    const opening = openingOf(this.choice(), event);
    if (opening === 'new-tab') return;
    event.preventDefault();
    this.opened.emit(opening);
  }
}
