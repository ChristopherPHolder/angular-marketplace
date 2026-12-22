import {
  Directive,
  computed,
  inject,
  input,
  numberAttribute,
  output,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  AddingChoice,
  AddingResponse,
  addingToTheBag,
  countLabel,
  responseTo,
} from './adding';
import { flyToBag } from './fly-to-bag';

/**
 * For the button that adds something. Call `celebrate()` once it really is in
 * the bag, and do what `responded` says. The button styles `data-count` as a
 * badge, with `content: attr(data-count)`.
 */
@Directive({
  selector: 'button[interactionAdding]',
  exportAs: 'interactionAdding',
  host: { '[attr.data-count]': 'count() || null' },
})
export class AddingDirective {
  private readonly interactions = inject(Interactions);

  /** Overrules what the market chose, for this button only. */
  readonly given = input<AddingChoice | ''>('', { alias: 'interactionAdding' });
  /** How many of this are in the bag already. */
  readonly quantity = input(0, { transform: numberAttribute });

  readonly responded = output<AddingResponse>();

  private readonly choice = computed(
    () => this.given() || this.interactions.choice(addingToTheBag),
  );
  protected readonly count = computed(() =>
    this.choice() === 'count-on-the-button' ? countLabel(this.quantity()) : '',
  );

  /** Hand it the picture and the bag's icon where there are any. */
  async celebrate(picture?: HTMLElement, bag?: HTMLElement): Promise<void> {
    const choice = this.choice();
    const flew =
      choice === 'fly-to-the-bag' && picture && bag
        ? await flyToBag(picture, bag)
        : false;
    this.responded.emit(responseTo(choice, flew));
  }
}
