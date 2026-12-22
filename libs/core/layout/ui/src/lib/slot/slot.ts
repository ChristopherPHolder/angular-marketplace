import { Directive, TemplateRef, inject, input } from '@angular/core';

/**
 * What the code itself puts in a slot. The market's own sections come after it.
 * `<ng-template coreSlot="main">…</ng-template>`
 */
@Directive({ selector: 'ng-template[coreSlot]' })
export class Slot {
  readonly coreSlot = input.required<string>();
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}
