import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readListAndDetailOptions } from '../list-and-detail-options';

/** Three panes next to each other, each scrolling by itself. The first one can be folded. */
@Component({
  selector: 'layout-workspace-list-and-detail-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './list-and-detail-desktop.html',
  styleUrl: './list-and-detail-desktop.scss',
  host: { '[attr.data-list-width]': 'settings().listWidth' },
})
export class ListAndDetailDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readListAndDetailOptions(this.options()),
  );
  protected readonly menuOpen = linkedSignal(() => this.settings().showMenu);
}
