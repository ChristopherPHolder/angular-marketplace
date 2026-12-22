import { Component, input, model, inject } from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Icon } from '@marketplace/design-system/icon';
import { Modal } from '../modal/modal';

/** Asks for attention, above the page. The buttons go in the slot `actions`. */
@Component({
  selector: 'ds-dialog',
  imports: [Icon, Modal],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
})
export class Dialog {
  readonly open = model(false);
  readonly heading = input.required<string>();
  readonly closeLabel = input.required<string>();
  readonly size = input<'small' | 'medium' | 'large'>('medium');
  /** Without it, only the content can close the dialog. For a choice that has to be made. */
  readonly dismissible = input(true);

  protected readonly headingId = inject(UniqueIds).next('ds-dialog');
}
