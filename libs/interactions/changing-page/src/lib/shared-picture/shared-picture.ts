import {
  DestroyRef,
  Directive,
  Service,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { changingPage } from '../changing-page';

/**
 * Knows which picture of a listing takes part. Two with the same name on one
 * page, such as in the results and under "seen before", would stop the browser
 * from moving anything.
 */
@Service()
export class SharedPictures {
  private readonly waiting = signal<
    readonly { readonly owner: object; readonly id: () => string | undefined }[]
  >([]);

  /** The first one on the page wins, until it goes away. */
  takesPart(owner: object, id: string): boolean {
    return this.waiting().find((other) => other.id() === id)?.owner === owner;
  }

  add(owner: object, id: () => string | undefined): () => void {
    this.waiting.update((waiting) => [...waiting, { owner, id }]);
    return () =>
      this.waiting.update((waiting) =>
        waiting.filter((other) => other.owner !== owner),
      );
  }
}

/**
 * For the picture on a card and the large one on the page it opens. With the
 * same id on both, the first grows into the second, where the market wants it:
 *
 * ```html
 * <img [interactionSharedPicture]="listing.id" … />
 * ```
 */
@Directive({
  selector: '[interactionSharedPicture]',
  host: { '[style.view-transition-name]': 'name()' },
})
export class SharedPicture {
  private readonly interactions = inject(Interactions);
  private readonly pictures = inject(SharedPictures);

  /** The listing's id, once it is known. */
  readonly interactionSharedPicture = input<string>();

  protected readonly name = computed(() => {
    const id = this.interactionSharedPicture();
    const grows =
      this.interactions.choice(changingPage) ===
      'picture-grows-into-the-next-page';
    return id && grows && this.pictures.takesPart(this, id)
      ? pictureName(id)
      : null;
  });

  constructor() {
    inject(DestroyRef).onDestroy(
      this.pictures.add(this, this.interactionSharedPicture),
    );
  }
}

/**
 * A name CSS accepts for any id. Everything unusual becomes its number, so two
 * ids never end up with the same name.
 */
function pictureName(id: string): string {
  const safe = id.replace(
    /[^a-z\d-]/gi,
    (character) => `_${character.codePointAt(0)?.toString(16)}_`,
  );
  return `picture-${safe}`;
}
