import {
  Directive,
  ElementRef,
  Renderer2,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  OpenedHere,
  OpeningChoice,
  openingAListing,
} from '../opening-a-listing';

/**
 * Lets the link of a card open the way the market chose. It goes on any real
 * link, which keeps doing what it does for the page and a new tab. `opened`
 * only fires for the ways that stay here:
 *
 * ```html
 * <a
 *   [coreMarketLink]="'listing/' + listing.id"
 *   interactionOpening
 *   [expanded]="isExpanded()"
 *   (opened)="show($event, listing)"
 * >
 *   {{ listing.title }}
 * </a>
 * ```
 *
 * Holding ctrl or cmd is stronger than anything a market chose.
 */
@Directive({
  selector: 'a[interactionOpening]',
  exportAs: 'interactionOpening',
  host: {
    '[attr.aria-haspopup]': "opensOnTop() ? 'dialog' : null",
    '[attr.aria-expanded]':
      "choice() === 'expand-in-place' ? expanded() : null",
  },
})
export class Opening {
  private readonly interactions = inject(Interactions);

  /** Overrules what the market chose, for this link only. */
  readonly interactionOpening = input<OpeningChoice | ''>('');
  /** For `expand-in-place`: whether the details show right now. */
  readonly expanded = input(false, { transform: booleanAttribute });

  /** Show the listing here. */
  readonly opened = output<OpenedHere>();

  /** To tell people beforehand, such as with an icon for a new tab. */
  readonly choice = computed(
    () =>
      this.interactionOpening() || this.interactions.choice(openingAListing),
  );
  protected readonly opensOnTop = computed(() =>
    ['quick-view', 'side-panel'].includes(this.choice()),
  );

  constructor() {
    const link = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const routerLink = inject(RouterLink, { self: true, optional: true });
    const renderer = inject(Renderer2);

    effect(() => {
      const target = this.choice() === 'new-tab' ? '_blank' : undefined;
      // A router link has to know, or it would open the page here as well.
      if (routerLink) routerLink.target = target;
      else if (target) renderer.setAttribute(link, 'target', target);
      else renderer.removeAttribute(link, 'target');
    });

    // Before a router link on the same element hears of the click.
    renderer.listen(link, 'click', (event) => this.click(event, link), {
      capture: true,
    });
  }

  private click(event: MouseEvent, link: HTMLElement): void {
    const choice = this.choice();
    if (choice === 'go-to-the-page' || choice === 'new-tab') return;
    const wantsElsewhere =
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    // A button on the card, such as "save", isn't a click on the card.
    const pressed = (event.target as Element).closest('a, button, input');
    if (wantsElsewhere || pressed !== link) return;
    event.preventDefault();
    event.stopPropagation();
    this.opened.emit(choice);
  }
}
