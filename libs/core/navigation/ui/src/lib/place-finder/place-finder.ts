import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import {
  CommandMenu,
  MenuCommand,
} from '@marketplace/design-system/command-menu';
import { Icon } from '@marketplace/design-system/icon';

export interface FoundPlace {
  readonly path: string;
  readonly label: string;
  /** Where it belongs, such as "Warehouse". */
  readonly area: string;
}

/** A few letters lead anywhere. Ctrl or ⌘ and K opens it too. */
@Component({
  selector: 'core-place-finder',
  imports: [Button, CommandMenu, Icon, TextPipe],
  template: `
    <button
      dsButton
      type="button"
      variant="ghost"
      size="small"
      [attr.aria-label]="'Find a page' | text"
      (click)="isOpen.set(true)"
    >
      <ds-icon name="search" [size]="18" />
      <span>{{ 'Find a page' | text }}</span>
    </button>
    <ds-command-menu
      [(open)]="isOpen"
      [commands]="commands()"
      [label]="'Find a page' | text"
      [placeholder]="'Such as shifts, themes or refunds' | text"
      [closeLabel]="'Close' | text"
      [emptyLabel]="'There is no page like that' | text"
      (chosen)="go($event)"
    />
  `,
  styles: `
    /* The magnifier says it all where there is no room. */
    @media (width < 64rem) {
      button span {
        display: none;
      }
    }
  `,
})
export class PlaceFinder {
  /** Only those this person may open. */
  readonly places = input.required<readonly FoundPlace[]>();
  /** The path of the one somebody wants to go to. */
  readonly chosen = output<string>();

  private readonly texts = inject(Texts);
  protected readonly isOpen = signal(false);
  protected readonly commands = computed((): readonly MenuCommand[] =>
    this.places().map(({ path, label, area }) => ({
      id: path,
      label: this.texts.text(label),
      group: this.texts.text(area),
      keywords: this.texts.text(area),
    })),
  );

  protected go({ id }: MenuCommand): void {
    this.isOpen.set(false);
    this.chosen.emit(id);
  }
}
