import {
  Directive,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  OptionValue,
  Picked,
  PickingChoice,
  Variant,
  pickingAVariant,
} from '../picking-a-variant';
import { pick, valuesOf, variantOf } from '../variants';

export interface ImageToShow {
  /** Counted from 0. */
  readonly image: number;
  /** Move there, or swap it without movement. */
  readonly slides: boolean;
}

/**
 * For the part of a page where people pick a size or color. Knows what goes
 * together, and which picture to show:
 *
 * ```html
 * <div
 *   [interactionPickingVariant]="listing.variants"
 *   #picker="interactionPickingVariant"
 *   [(picked)]="picked"
 *   (imageChange)="gallery.show($event)"
 * >
 *   @for (option of picker.options(); track option.name) {
 *     @for (value of option.values; track value.value) {
 *       <button [interactionVariantOption]="option.name" [value]="value.value">
 *         {{ value.value }}
 *       </button>
 *     }
 *   }
 * </div>
 * ```
 *
 * With `open-a-sheet`, `data-picking` has that name. CSS turns the options into
 * a sheet where there is little room, and shows it with `[data-open]`, which
 * `open()` and `close()` set. Elsewhere it leaves them in the page.
 */
@Directive({
  selector: '[interactionPickingVariant]',
  exportAs: 'interactionPickingVariant',
  host: {
    '[attr.data-picking]': 'used()',
    '[attr.data-open]': "isOpen() ? '' : null",
    '(keydown.escape)': 'close()',
  },
})
export class VariantPicker<V extends Variant = Variant> {
  private readonly interactions = inject(Interactions);

  readonly interactionPickingVariant = input.required<readonly V[]>();
  /** Overrules what the market chose, for this listing only. */
  readonly choice = input<PickingChoice>();
  readonly picked = model<Picked>({});

  /** Only when the picture changes: another size has the same ones. */
  readonly imageChange = output<ImageToShow>();

  protected readonly used = computed(
    () => this.choice() ?? this.interactions.choice(pickingAVariant),
  );
  private readonly opened = signal(false);
  readonly isOpen = this.opened.asReadonly();

  /** What can be bought, once every option is picked. */
  readonly variant = computed(() =>
    variantOf(this.interactionPickingVariant(), this.picked()),
  );
  readonly options = computed<
    { readonly name: string; readonly values: readonly OptionValue[] }[]
  >(() => {
    const variants = this.interactionPickingVariant();
    const names = new Set(variants.flatMap((it) => Object.keys(it.options)));
    return Array.from(names, (name) => ({
      name,
      values: valuesOf(variants, this.picked(), name),
    }));
  });

  pick(name: string, value: string): void {
    const before = this.imageOf(this.picked());
    this.picked.update((picked) =>
      pick(this.interactionPickingVariant(), picked, name, value),
    );
    const image = this.imageOf(this.picked());
    if (image !== undefined && image !== before) {
      const slides = this.used() === 'slide-to-the-image';
      this.imageChange.emit({ image, slides });
    }
    // What is sold out isn't the end of the search.
    if (this.variant()?.isAvailable) this.close();
  }

  open(): void {
    this.opened.set(true);
  }

  close(): void {
    this.opened.set(false);
  }

  /** The color alone already says which picture, when all its sizes share one. */
  private imageOf(picked: Picked): number | undefined {
    const possible = this.interactionPickingVariant().filter(({ options }) =>
      Object.entries(picked).every(([name, value]) => options[name] === value),
    );
    const images = new Set(possible.map(({ image }) => image));
    return images.size === 1 ? [...images][0] : undefined;
  }
}
