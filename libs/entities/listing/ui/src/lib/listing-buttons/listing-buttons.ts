import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Listing } from '@marketplace/entities/listing/model';

const BUTTONS = [
  { name: 'compare.toggle', label: 'Compare', icon: 'repeat' },
  { name: 'saved.toggle', label: 'Save it for later', icon: 'heart' },
] as const;

/** What somebody can do with a listing without opening it. Empty where the market has none of it. */
@Component({
  selector: 'entity-listing-buttons',
  imports: [Button, Icon, TextPipe],
  template: `@if (canView()) {
      <button
        type="button"
        dsButton
        iconOnly
        variant="secondary"
        aria-haspopup="dialog"
        [title]="'Quick view' | text"
        [attr.aria-label]="('Quick view' | text) + ': ' + listing().title"
        (click)="viewed.emit()"
      >
        <ds-icon name="eye" [size]="18" />
      </button>
    }
    @for (button of buttons(); track button.name) {
      <button
        type="button"
        dsButton
        iconOnly
        variant="secondary"
        [attr.aria-pressed]="isOn(button.name)"
        [title]="button.label | text"
        [attr.aria-label]="(button.label | text) + ': ' + listing().title"
        (click)="run(button.name)"
      >
        <ds-icon
          [name]="button.icon"
          [filled]="isOn(button.name)"
          [size]="18"
        />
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
  /** Set it when `viewed` is handled. */
  readonly canView = input(false, { transform: booleanAttribute });
  /** Somebody wants to see more of it without leaving the page. */
  readonly viewed = output<void>();
  private readonly actions = inject(Actions);

  protected readonly buttons = computed(() =>
    BUTTONS.filter(({ name }) => this.actions.isAvailable(name)),
  );

  protected isOn(name: string): boolean {
    return this.actions.isOn(this.asked(name));
  }

  protected run(name: string): void {
    void this.actions.run(this.asked(name));
  }

  private asked(name: string) {
    return { name, params: { listingId: this.listing().id } };
  }
}
