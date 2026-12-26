import { Directive, TemplateRef, inject, input } from '@angular/core';

/**
 * When a page shows what it brings for a slot:
 * - `always`, before the market's own sections
 * - `last`, after them, such as a form that others help to fill in
 * - `default`, only while the market put nothing in that slot
 * - `alone`, instead of everything else, such as that something is gone
 */
export type SlotUse = 'always' | 'last' | 'default' | 'alone';

/**
 * What the code itself puts in a slot, around the market's own sections.
 * `<ng-template coreSlot="main" use="default">…</ng-template>`
 */
@Directive({ selector: 'ng-template[coreSlot]' })
export class Slot {
  readonly coreSlot = input.required<string>();
  readonly use = input<SlotUse>('always');
  /** What it comes down to, for where it is folded away: `€40`. */
  readonly brief = input<string>();
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}
