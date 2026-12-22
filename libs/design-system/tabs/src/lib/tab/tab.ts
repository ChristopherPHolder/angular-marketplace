import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  InjectionToken,
  Signal,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** What a tab needs to know about the tabs it is one of. */
export interface TabSelection {
  readonly selectedTab: Signal<Tab | undefined>;
}

export const TAB_SELECTION = new InjectionToken<TabSelection>('TAB_SELECTION');

/**
 * One tab and what it shows. Put the content in an `<ng-template>` to create it
 * only once the tab is opened.
 */
@Component({
  selector: 'ds-tab',
  imports: [NgTemplateOutlet],
  template: `
    @if (opened() && lazy(); as template) {
      <ng-container [ngTemplateOutlet]="template" />
    }
    <ng-content />
  `,
  styleUrl: './tab.scss',
  host: {
    role: 'tabpanel',
    tabindex: '0',
    '[id]': 'panelId',
    '[attr.aria-labelledby]': 'id',
    '[hidden]': '!selected()',
  },
})
export class Tab {
  private readonly selection = inject(TAB_SELECTION);

  /**
   * What `selected` of the tabs is called when this one is open. Always say it.
   * It is empty until then, because the tabs before this one ask for it earlier.
   */
  readonly value = input('');
  readonly label = input.required<string>();
  /** A short extra behind the label, such as the number of reviews. */
  readonly badge = input<string | number>();
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly id = inject(UniqueIds).next('ds-tab');
  readonly panelId = `${this.id}-panel`;

  protected readonly lazy = contentChild(TemplateRef, { descendants: false });
  protected readonly selected = computed(
    () => this.selection.selectedTab() === this,
  );
  /** Stays open after the first time, so nothing in it is lost. */
  protected readonly opened = linkedSignal<boolean, boolean>({
    source: this.selected,
    computation: (selected, before) => selected || !!before?.value,
  });
}
