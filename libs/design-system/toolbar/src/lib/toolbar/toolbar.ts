import {
  Component,
  computed,
  contentChildren,
  input,
  linkedSignal,
} from '@angular/core';
import {
  TOOLBAR_FOCUS,
  ToolbarFocus,
  ToolbarItem,
} from '../toolbar-item/toolbar-item';

/** Actions that belong together. One stop for the tab key, then the arrow keys. */
@Component({
  selector: 'ds-toolbar',
  template: '<ng-content />',
  styleUrl: './toolbar.scss',
  providers: [{ provide: TOOLBAR_FOCUS, useExisting: Toolbar }],
  host: {
    role: 'toolbar',
    '[attr.aria-label]': 'label()',
    '[attr.aria-orientation]': 'orientation()',
    '[class]': 'orientation()',
    '(keydown)': 'onKey($event)',
  },
})
export class Toolbar implements ToolbarFocus {
  readonly label = input.required<string>();
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

  private readonly items = contentChildren(ToolbarItem, { descendants: true });
  private readonly enabled = computed(() =>
    this.items().filter((item) => !item.disabled()),
  );

  /** The control used last, as long as it can be used. */
  private readonly last = linkedSignal<ToolbarItem | undefined>(() =>
    this.enabled().at(0),
  );
  readonly tabStop = computed(() => {
    const last = this.last();
    return last && this.enabled().includes(last) ? last : this.enabled().at(0);
  });

  focused(item: ToolbarItem): void {
    this.last.set(item);
  }

  protected onKey(event: KeyboardEvent): void {
    // A text field needs these keys itself.
    if ((event.target as Element).matches('input, textarea, select')) return;
    const items = this.enabled();
    const position = items.findIndex((item) => item === this.tabStop());
    const [next, previous] =
      this.orientation() === 'vertical'
        ? ['ArrowDown', 'ArrowUp']
        : ['ArrowRight', 'ArrowLeft'];
    const targets: Record<string, number> = {
      [next]: (position + 1) % items.length,
      [previous]: position - 1,
      Home: 0,
      End: -1,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    items.at(targets[event.key])?.element.focus();
  }
}
