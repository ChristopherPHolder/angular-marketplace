import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  Button,
  ButtonSize,
  ButtonVariant,
} from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';

/**
 * Keeps what somebody looks for, so they hear about new things that fit. Not
 * there when nothing is asked for, or when this market has no saved searches.
 *
 * ```html
 * <core-save-search [search]="search.asked()" />
 * ```
 */
@Component({
  selector: 'core-save-search',
  imports: [Button, Icon, TextPipe],
  template: `@if (isThere()) {
    <button
      type="button"
      dsButton
      [variant]="variant()"
      [size]="size()"
      [wide]="wide()"
      (click)="press()"
    >
      <ds-icon name="bookmark" [filled]="isSaved()" />
      <span>{{ (isSaved() ? 'Saved' : label()) | text }}</span>
    </button>
  }`,
  styles: `
    :host:empty {
      display: none;
    }
    ds-icon {
      transition: scale var(--motion) var(--ease-out);
    }
    button:active ds-icon {
      scale: 0.8;
    }
    /* The words stay for who listens instead of looks. */
    @container (width < 30rem) {
      :host(.small-when-narrow) span {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    }
  `,
  host: { '[class.small-when-narrow]': 'smallWhenNarrow()' },
})
export class SaveSearch {
  private readonly actions = inject(Actions);

  /** In one line, see `writtenSearch()`. */
  readonly search = input.required<string>();
  readonly label = input('Save this search');
  readonly variant = input<ButtonVariant>('secondary');
  readonly size = input<ButtonSize>('medium');
  readonly wide = input(false, { transform: booleanAttribute });
  /** Only the icon, where a row has no room for words. */
  readonly smallWhenNarrow = input(false, { transform: booleanAttribute });

  private readonly action = computed(() => ({
    name: 'search.save',
    params: { query: this.search() },
  }));
  protected readonly isThere = computed(
    () => !!this.search() && this.actions.isAvailable('search.save'),
  );
  protected readonly isSaved = computed(() => this.actions.isOn(this.action()));

  protected press(): void {
    void this.actions.run(this.action());
  }
}
