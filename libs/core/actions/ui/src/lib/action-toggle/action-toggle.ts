import { Component, computed, inject, input, signal } from '@angular/core';
import { ActionParams, Actions } from '@marketplace/core/actions/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon, IconName } from '@marketplace/design-system/icon';

/**
 * A round button for something that is on or off, such as the heart that saves
 * a listing. Nothing is there when this market doesn’t have the action.
 *
 * ```html
 * <core-action-toggle
 *   name="saved.toggle"
 *   icon="heart"
 *   label="Save it for later"
 *   [about]="listing().title"
 *   [params]="{ listingId: listing().id }"
 * />
 * ```
 */
@Component({
  selector: 'core-action-toggle',
  imports: [Icon, TextPipe],
  template: `@if (isThere()) {
    <button
      type="button"
      [class.pressed]="wasPressed()"
      [attr.aria-pressed]="isOn()"
      [attr.aria-label]="(label() | text) + (about() && ': ' + about())"
      [title]="label() | text"
      (click)="press()"
    >
      <ds-icon [name]="icon()" [filled]="isOn()" [size]="20" />
    </button>
  }`,
  styleUrl: './action-toggle.scss',
  host: { '[class.on]': 'isOn()' },
})
export class ActionToggle {
  private readonly actions = inject(Actions);

  /** Such as `saved.toggle`. */
  readonly name = input.required<string>();
  readonly icon = input.required<IconName>();
  readonly label = input.required<string>();
  /** Tells one from another where there are many: the title of the listing. */
  readonly about = input('');
  readonly params = input<ActionParams>({});

  protected readonly isThere = computed(() =>
    this.actions.isAvailable(this.name()),
  );
  protected readonly isOn = computed(() =>
    this.actions.isOn({ name: this.name(), params: this.params() }),
  );
  /** It jumps when somebody presses it, and not because a page opens. */
  protected readonly wasPressed = signal(false);

  protected press(): void {
    this.wasPressed.set(true);
    void this.actions.run({ name: this.name(), params: this.params() });
  }
}
