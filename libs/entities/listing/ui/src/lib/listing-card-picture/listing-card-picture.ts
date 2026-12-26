import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { ActionToggle } from '@marketplace/core/actions/ui';
import { Actions } from '@marketplace/core/actions/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { AgoPipe, TextPipe } from '@marketplace/core/localization/ui';
import { backdropOf, sizesOf, srcsetOf } from '@marketplace/core/media/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import {
  Listing,
  LISTING_KIND,
  isAuctionRunning,
} from '@marketplace/entities/listing/model';
import { SharedPicture } from '@marketplace/interactions/changing-page';
import {
  Pointing,
  VideoWhilePointing,
} from '@marketplace/interactions/pointing-at-a-card';
import { SwipeAction, Swiping } from '@marketplace/interactions/swiping-a-card';

/** More dots than this say nothing about where somebody is. */
const MOST_PICTURES = 5;
/** How far a picture follows a finger that asks for something there isn't. */
const RESISTANCE = 0.25;
/** From here on, whoever wants it should hurry. */
const SOON = 3 * 3_600_000;

/**
 * The pictures of a listing on a card, with the buttons for shoppers on them. It
 * does what the market chose for pointing at a card and for swiping it, so the
 * card itself needs both:
 *
 * ```ts
 * hostDirectives: [Pointing, { directive: Swiping, inputs: ['interactionSwiping'] }]
 * ```
 */
@Component({
  selector: 'entity-listing-card-picture',
  imports: [
    ActionToggle,
    AgoPipe,
    Badge,
    Button,
    Icon,
    Image,
    KindLabel,
    SharedPicture,
    TextPipe,
    VideoWhilePointing,
  ],
  templateUrl: './listing-card-picture.html',
  styleUrl: './listing-card-picture.scss',
  host: {
    '[class.open]': 'pointing.isPointedAt() || areActionsOpen()',
    '[class.waits-for-mouse]': "pointing.choice() === 'show-buttons'",
    '[class.waits-for-swipe]':
      "['show-actions', 'save-or-skip'].includes(swiping.choice())",
  },
})
export class ListingCardPicture {
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly actions = inject(Actions, { optional: true });
  protected readonly pointing = inject(Pointing);
  protected readonly swiping = inject(Swiping);
  protected readonly listingKind = LISTING_KIND;

  readonly listing = input.required<Listing>();
  readonly ratio = input('4 / 3');
  /** Without anything written on it. */
  readonly plain = input(false, { transform: booleanAttribute });
  /** With buttons to save and compare it, for whoever might buy it. */
  readonly buttons = input(false, { transform: booleanAttribute });
  readonly sizes = input(sizesOf({ phone: '50vw', desktop: '25vw' }));

  protected readonly params = computed(() => ({
    listingId: this.listing().id,
  }));
  protected readonly pictures = computed(() =>
    this.listing()
      .pictures.slice(0, MOST_PICTURES)
      .map((picture) => ({ ...picture, srcset: srcsetOf(picture) })),
  );
  protected readonly backdrop = computed(() => {
    const picture = this.listing().pictures[0];
    return picture && backdropOf(picture);
  });
  protected readonly canTurn = computed(
    () => this.swiping.choice() === 'next-image' && this.pictures().length > 1,
  );
  protected readonly video = computed(() =>
    this.pointing.choice() === 'play-video'
      ? this.listing().videoAddress
      : undefined,
  );

  /** Only of an auction somebody can still bid at. */
  protected readonly endsAt = computed(() =>
    isAuctionRunning(this.listing()) ? this.listing().endsAt : undefined,
  );
  protected readonly isSoon = computed(
    () => Date.parse(this.endsAt() ?? '') - Date.now() < SOON,
  );

  private readonly chosen = linkedSignal({
    source: () => this.listing().id,
    computation: () => 0,
  });
  /** Which picture is in sight. */
  protected readonly at = computed(() =>
    !this.chosen() && this.pointing.effect() === 'second-image'
      ? Math.min(1, this.pictures().length - 1)
      : this.chosen(),
  );
  /** Under a finger they lie side by side. A mouse fades one into the next. */
  protected readonly slides = signal(false);

  /** Nobody downloads a picture before it is likely that they see it. */
  protected readonly loaded = linkedSignal<number, number>({
    source: () => {
      const comesNext =
        this.canTurn() &&
        (this.pointing.isPointedAt() || this.swiping.offset() !== 0);
      return this.at() + (comesNext ? 2 : 1);
    },
    computation: (wanted, before) => Math.max(wanted, before?.value ?? 1),
  });

  /** How far the picture is from its place while a finger holds it. */
  protected readonly pull = computed(() => {
    const offset = this.swiping.offset();
    if (!offset || this.isSkipped()) return 0;
    if (this.swiping.choice() === 'save-or-skip') return offset;
    const readsFromRight = this.element.matches(':dir(rtl)');
    const isForward = offset < 0 !== readsFromRight;
    const isPossible =
      this.canTurn() && this.has(this.chosen() + (isForward ? 1 : -1));
    return isPossible ? offset : offset * RESISTANCE;
  });

  protected readonly areActionsOpen = signal(false);
  protected readonly isSkipped = linkedSignal({
    source: () => this.listing().id,
    computation: () => false,
  });

  constructor() {
    this.swiping.swiped.subscribe((action) => {
      this.slides.set(true);
      this.do(action);
    });
  }

  /** The other pictures, with a mouse. */
  protected turn(steps: 1 | -1): void {
    this.slides.set(false);
    this.go(this.at() + steps);
  }

  protected do(action: SwipeAction): void {
    switch (action) {
      case 'next-image':
        return this.go(this.chosen() + 1);
      case 'previous-image':
        return this.go(this.chosen() - 1);
      case 'show-actions':
        return this.areActionsOpen.set(true);
      case 'hide-actions':
        return this.areActionsOpen.set(false);
      case 'skip':
        return this.isSkipped.set(true);
      case 'save':
        return this.isSkipped() ? this.isSkipped.set(false) : this.save();
    }
  }

  /** Nobody takes something off their list by saying yes to it twice. */
  private save(): void {
    const save = { name: 'saved.toggle', params: this.params() };
    if (!this.actions?.isOn(save)) void this.actions?.run(save);
  }

  private go(to: number): void {
    if (this.has(to)) this.chosen.set(to);
  }

  protected has(index: number): boolean {
    return index >= 0 && index < this.pictures().length;
  }
}
