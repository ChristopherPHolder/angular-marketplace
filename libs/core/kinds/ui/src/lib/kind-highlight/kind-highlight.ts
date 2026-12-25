import { NgComponentOutlet } from '@angular/common';
import { Component, ViewEncapsulation, computed, input } from '@angular/core';
import { KindViews, Thing, camelName } from '@marketplace/core/kinds/util';

/**
 * What people look for in this kind of thing. Every entity draws its own, and
 * has these classes to do it: `line`, `muted`, `good`, `warn` and `figure`.
 */
@Component({
  selector: 'core-kind-highlight',
  imports: [NgComponentOutlet],
  template: `<ng-container
    *ngComponentOutlet="views().highlight ?? null; inputs: inputs()"
  />`,
  styleUrl: './kind-highlight.scss',
  // It styles what the entity draws.
  encapsulation: ViewEncapsulation.None,
})
export class KindHighlight<T extends Thing> {
  readonly views = input.required<KindViews<T>>();
  readonly one = input.required<T>();

  protected readonly inputs = computed(() => ({
    [camelName(this.views().kind)]: this.one(),
  }));
}
