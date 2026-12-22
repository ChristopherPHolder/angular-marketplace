import { Directive, TemplateRef, inject, input } from '@angular/core';

/** A template in our own view, with what it stands for, to hand to a layout. */
@Directive({ selector: 'ng-template[coreLayoutPart]' })
export class LayoutPart<T> {
  readonly coreLayoutPart = input.required<T>();
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}
