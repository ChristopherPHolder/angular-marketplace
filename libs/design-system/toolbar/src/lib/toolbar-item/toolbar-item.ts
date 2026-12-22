import {
  Directive,
  ElementRef,
  InjectionToken,
  Signal,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';

/** What a control needs to know about the toolbar it is in. */
export interface ToolbarFocus {
  readonly tabStop: Signal<ToolbarItem | undefined>;
  focused(item: ToolbarItem): void;
}

export const TOOLBAR_FOCUS = new InjectionToken<ToolbarFocus>('TOOLBAR_FOCUS');

/** Any button, link or select in a toolbar, so that the arrow keys reach it. */
@Directive({
  selector: '[dsToolbarItem]',
  host: {
    '[attr.tabindex]': 'isTabStop() ? 0 : -1',
    '[attr.disabled]': 'disabled() ? "" : null',
    '(focus)': 'toolbar.focused(this)',
  },
})
export class ToolbarItem {
  protected readonly toolbar = inject(TOOLBAR_FOCUS);

  readonly disabled = input(false, { transform: booleanAttribute });

  readonly element: HTMLElement = inject(ElementRef).nativeElement;

  protected readonly isTabStop = computed(
    () => this.toolbar.tabStop() === this,
  );
}
