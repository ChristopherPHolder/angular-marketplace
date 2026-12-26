import {
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  Service,
  Signal,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Interactions } from '@marketplace/core/interactions/util';
import { changingPage } from '../changing-page';

interface Part {
  readonly owner: object;
  /** Such as `title category/demo:4`. Undefined while nobody knows what it shows. */
  readonly name: Signal<string | undefined>;
  readonly element: HTMLElement;
}

/**
 * Knows which picture and title take part when the page changes. Two with the
 * same name on one page, such as in the results and under "seen before", would
 * stop the browser from moving anything.
 */
@Service()
export class SharedParts {
  private readonly document = inject(DOCUMENT);
  private readonly parts = signal<readonly Part[]>([]);
  /** In the address people leave, or in the one they go to. */
  private readonly involved = signal<ReadonlySet<string>>(new Set());
  /** On the page people leave: the ones they pressed. */
  private readonly pressed = signal<ReadonlyMap<string, object>>(new Map());
  /** On the page they go to: the how manieth of that name. */
  private readonly places = signal<ReadonlyMap<string, number>>(new Map());
  /** The same for every page they have left, for when they come back. */
  private readonly left = new Map<string, ReadonlyMap<string, number>>();

  private readonly moves = signal(0);
  /**
   * While a page changes. A picture that is replaced now stops the movement, so
   * whoever has a better one waits.
   */
  readonly isMoving = computed(() => this.moves() > 0);

  constructor() {
    const router = inject(Router);
    router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) this.prepare(router.url, event);
    });
  }

  /** Until it is over, however it ends. */
  moveDuring(movement: Promise<unknown>): void {
    this.moves.update((moves) => moves + 1);
    const end = () => this.moves.update((moves) => moves - 1);
    movement.then(end, end);
  }

  /**
   * Only for what people go to or come from: each part that moves costs the
   * browser a copy.
   */
  takesPart(owner: object, name: string): boolean {
    if (!this.isInvolved(name)) return false;
    const all = this.parts().filter((part) => part.name() === name);
    const pressed = this.pressed().get(name);
    const one =
      all.find((part) => part.owner === pressed) ??
      all[this.places().get(name) ?? 0] ??
      all[0];
    return one?.owner === owner;
  }

  /** The picture of one on this page, for whatever starts from it. */
  findPicture(id: string): HTMLElement | undefined {
    return this.parts().find((part) => part.name() === `picture ${id}`)
      ?.element;
  }

  add(part: Part): () => void {
    this.parts.update((parts) => [...parts, part]);
    return () =>
      this.parts.update((parts) => parts.filter((other) => other !== part));
  }

  private prepare(
    from: string,
    { url: to, navigationTrigger }: NavigationStart,
  ): void {
    this.involved.set(new Set([...partsOf(from), ...partsOf(to)]));
    const pressed = new Map<string, object>();
    const places = new Map<string, number>();
    for (const [name, all] of this.involvedParts()) {
      const one = this.pressedOneOf(all);
      pressed.set(name, one.owner);
      places.set(name, all.indexOf(one));
    }
    this.pressed.set(pressed);
    this.left.set(pathOf(from), places);
    const isGoingBack = navigationTrigger === 'popstate';
    this.places.set((isGoingBack && this.left.get(pathOf(to))) || new Map());
  }

  private involvedParts(): Map<string, [Part, ...Part[]]> {
    const found = new Map<string, [Part, ...Part[]]>();
    for (const part of this.parts()) {
      const name = part.name();
      if (!name || !this.isInvolved(name)) continue;
      const others = found.get(name);
      if (others) others.push(part);
      else found.set(name, [part]);
    }
    return found;
  }

  private isInvolved(name: string): boolean {
    const id = name.slice(name.search(/[^ /]+$/));
    return this.involved().has(id);
  }

  /** The one nearest to what has the focus, or else the first one in sight. */
  private pressedOneOf(all: readonly [Part, ...Part[]]): Part {
    if (all.length === 1) return all[0];
    const { activeElement, body, defaultView: view } = this.document;
    for (
      let around = activeElement;
      around && around !== body;
      around = around.parentElement
    ) {
      const near = all.filter(({ element }) => around?.contains(element));
      if (near.length === 1) return near[0];
      if (near.length) break;
    }
    const isInSight = ({ element }: Part) => {
      const { top, bottom, width } = element.getBoundingClientRect();
      return width > 0 && bottom > 0 && top < (view?.innerHeight ?? 0);
    };
    return all.find(isInSight) ?? all[0];
  }
}

const pathOf = (url: string) => url.replace(/[?#].*/, '');

/** The ids in an address are among its parts. */
const partsOf = (url: string) =>
  decodeURI(pathOf(url))
    .split('/')
    .map((part) => part.replaceAll('%3A', ':'));

/** What the directives below have in common. */
function sharePart(part: 'picture' | 'title', id: Signal<string | undefined>) {
  const interactions = inject(Interactions);
  const parts = inject(SharedParts);
  const { nativeElement: element } =
    inject<ElementRef<HTMLElement>>(ElementRef);
  const owner = {};
  const name = computed(() => id() && `${part} ${id()}`);
  inject(DestroyRef).onDestroy(parts.add({ owner, name, element }));

  return computed(() => {
    const own = name();
    const grows =
      interactions.choice(changingPage) === 'picture-grows-into-the-next-page';
    return own && grows && parts.takesPart(owner, own) ? cssName(own) : null;
  });
}

/**
 * For the picture on a card and the large one on the page it opens. With the
 * same id on both, the first grows into the second, where the market wants it:
 *
 * ```html
 * <img [interactionSharedPicture]="'category/' + category.id" … />
 * ```
 */
@Directive({
  selector: '[interactionSharedPicture]',
  host: {
    '[style.view-transition-name]': 'name()',
    '[style.view-transition-class]': 'classes()',
  },
})
export class SharedPicture {
  /** Its kind and its id: a listing and a category may have the same one. */
  readonly interactionSharedPicture = input<string>();
  /** Without a background, so all of it has to stay in view. */
  readonly sharedCutOut = input<boolean | undefined>(false);

  protected readonly name = sharePart('picture', this.interactionSharedPicture);
  protected readonly classes = computed(
    () =>
      this.name() &&
      (this.sharedCutOut()
        ? 'shared-picture shared-cut-out'
        : 'shared-picture'),
  );
}

/** The same for a name on a card, and the title of the page it opens. */
@Directive({
  selector: '[interactionSharedTitle]',
  host: {
    '[style.view-transition-name]': 'name()',
    '[style.view-transition-class]': "name() && 'shared-title'",
  },
})
export class SharedTitle {
  readonly interactionSharedTitle = input<string>();

  protected readonly name = sharePart('title', this.interactionSharedTitle);
}

/**
 * A name CSS accepts for any id. Everything unusual becomes its number, so two
 * ids never end up with the same name.
 */
const cssName = (name: string) =>
  name.replace(
    /[^a-z\d-]/gi,
    (character) => `_${character.codePointAt(0)?.toString(16)}_`,
  );
