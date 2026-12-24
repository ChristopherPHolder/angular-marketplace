import { Component, computed, inject, input } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Listing } from '@marketplace/entities/listing/model';

const BUTTONS = [
  { name: 'saved.toggle', label: 'Save it for later', icon: 'heart' },
  { name: 'compare.add', label: 'Compare', icon: 'copy' },
] as const;

/** What somebody can do with a listing without opening it. Empty where the market has none of it. */
@Component({
  selector: 'entity-listing-buttons',
  imports: [Button, Icon, TextPipe],
  template: `@for (button of buttons(); track button.name) {
    <button
      type="button"
      dsButton
      iconOnly
      variant="secondary"
      [title]="button.label | text"
      [attr.aria-label]="(button.label | text) + ': ' + listing().title"
      (click)="run(button.name)"
    >
      <ds-icon [name]="button.icon" [size]="18" />
    </button>
  }`,
  styles: `
    :host {
      /* Above the link that covers the whole card. */
      position: relative;
      z-index: 2;
      display: flex;
      gap: calc(var(--space) * 2);
    }
    :host:empty {
      display: none;
    }
  `,
})
export class ListingButtons {
  readonly listing = input.required<Listing>();
  private readonly actions = inject(Actions);

  protected readonly buttons = computed(() =>
    BUTTONS.filter(({ name }) => this.actions.isAvailable(name)),
  );

  protected run(name: string): void {
    void this.actions.run({ name, params: { listingId: this.listing().id } });
  }
}
