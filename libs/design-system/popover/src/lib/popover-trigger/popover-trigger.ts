import { Directive, inject } from '@angular/core';
import { Popover } from '../popover/popover';

/** The button that opens and closes the `ds-popover` around it. */
@Directive({
  selector: 'button[dsPopoverTrigger]',
  host: {
    'aria-haspopup': 'dialog',
    '[attr.aria-expanded]': 'popover.open()',
    '[attr.aria-controls]': 'popover.panelId',
    '(click)': 'popover.open.set(!popover.open())',
  },
})
export class PopoverTrigger {
  protected readonly popover = inject(Popover);
}
