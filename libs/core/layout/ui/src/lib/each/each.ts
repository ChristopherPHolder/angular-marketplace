import { Directive, TemplateRef, inject, input } from '@angular/core';

/** What every one of them can use. */
export interface EachContext<T> {
  readonly $implicit: T;
  readonly index: number;
}

/** How one of several things looks in a `<core-arrangement>`, and which there are. */
@Directive({ selector: '[coreEach]' })
export class Each<T extends { readonly id: string }> {
  readonly coreEachOf = input.required<readonly T[]>();
  readonly template = inject<TemplateRef<EachContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T extends { readonly id: string }>(
    _each: Each<T>,
    context: unknown,
  ): context is EachContext<T> {
    return true;
  }
}
