import {
  DestroyRef,
  Directive,
  ElementRef,
  Service,
  inject,
} from '@angular/core';

/** The bags on the page. The button that adds something can be anywhere else. */
@Service()
export class BagTargets {
  private readonly bags = new Set<HTMLElement>();

  add(bag: HTMLElement): () => void {
    this.bags.add(bag);
    return () => this.bags.delete(bag);
  }

  /** The first that somebody can see: the header may have scrolled away. */
  findVisible(isVisible: (bag: HTMLElement) => boolean) {
    return [...this.bags].find(isVisible);
  }
}

/**
 * Marks where things fly to when they are added, usually the bag in the header:
 * `<a coreMarketLink="bag" interactionBagTarget>…</a>`.
 */
@Directive({ selector: '[interactionBagTarget]' })
export class BagTarget {
  constructor() {
    const { nativeElement } = inject<ElementRef<HTMLElement>>(ElementRef);
    inject(DestroyRef).onDestroy(inject(BagTargets).add(nativeElement));
  }
}
