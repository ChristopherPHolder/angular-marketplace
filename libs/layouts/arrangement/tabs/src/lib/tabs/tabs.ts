import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  DOCUMENT,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  signal,
  viewChildren,
} from '@angular/core';
import { LayoutItem, Only } from '@marketplace/core/layout/util';
import { TabKeys } from '../tab-keys';
import { TABS_DEFAULTS, readTabsOptions } from '../tabs-options';

/**
 * Tabs above the widgets, or in a column beside them. In a narrow place they are a bar
 * that scrolls sideways and stays at the top. Closed tabs stay in the page: search
 * engines read them, and the browser's own search opens the right one.
 */
@Component({
  selector: 'layout-tabs',
  imports: [NgTemplateOutlet, Only, TabKeys],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
  host: { '(window:resize)': 'settle()' },
})
export class Tabs {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(TABS_DEFAULTS, { transform: readTabsOptions });

  private readonly window = inject(DOCUMENT).defaultView;
  private readonly tabs = viewChildren<ElementRef<HTMLElement>>('tab');
  private readonly chosen = signal<string | undefined>(undefined);
  /**
   * Both kinds of screen have an open tab from the start, so there is always
   * something to read, also before any JavaScript runs.
   */
  protected readonly onPhone = computed(() =>
    openTab(this.items(), this.chosen(), 'phone'),
  );
  protected readonly onDesktop = computed(() =>
    openTab(this.items(), this.chosen(), 'desktop'),
  );
  protected readonly current = computed(
    () =>
      this.items().find(({ id }) => id === this.chosen()) ?? this.items()[0],
  );

  constructor() {
    afterRenderEffect(() => this.settle());
  }

  /** Chooses what this screen shows already, in case it doesn't have what was chosen. */
  protected settle(): void {
    const isPhone = this.window?.matchMedia?.('(width < 48rem)').matches;
    this.chosen.set((isPhone ? this.onPhone() : this.onDesktop())?.id);
  }

  protected open(item: LayoutItem): void {
    this.chosen.set(item.id);
    // Missing in tests, which have no layout.
    const tab = this.tabs()[this.items().indexOf(item)]?.nativeElement;
    tab?.scrollIntoView?.({ inline: 'center', block: 'nearest' });
  }
}

/** The chosen one, or the first when that isn't for this kind of screen. */
function openTab(
  items: readonly LayoutItem[],
  chosen: string | undefined,
  screen: LayoutItem['only'],
): LayoutItem | undefined {
  const here = items.filter(({ only }) => !only || only === screen);
  return here.find(({ id }) => id === chosen) ?? here[0];
}
