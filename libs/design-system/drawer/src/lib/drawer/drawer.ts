import { Component, input, model, inject } from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Modal } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';

/** A panel that slides in from a side, over the page. The slot `actions` stays at its bottom. */
@Component({
  selector: 'ds-drawer',
  imports: [Icon, Modal],
  templateUrl: './drawer.html',
  styleUrl: './drawer.scss',
})
export class Drawer {
  readonly open = model(false);
  readonly heading = input.required<string>();
  readonly closeLabel = input.required<string>();
  readonly side = input<'start' | 'end'>('end');
  /** Any CSS size. It never gets wider than the screen. */
  readonly width = input('26rem');

  protected readonly headingId = inject(UniqueIds).next('ds-drawer');
}
