import {
  Directive,
  TemplateRef,
  ViewContainerRef,
  computed,
  effect,
  inject,
  input,
  untracked,
} from '@angular/core';
import { Permissions } from '@marketplace/core/permissions/util';

/**
 * Shows something only to people who may use it:
 *
 * ```html
 * <button *corePermission="'order.refund'">Refund</button>
 * <button *corePermission="'order.refund'; else: askForAccess">Refund</button>
 * ```
 */
@Directive({ selector: '[corePermission]' })
export class IfPermission {
  readonly corePermission = input.required<string>();
  /** Shown instead, such as a way to ask for access. */
  readonly corePermissionElse = input<TemplateRef<unknown>>();

  private readonly permissions = inject(Permissions);
  private readonly template = inject<TemplateRef<unknown>>(TemplateRef);
  private readonly shown = computed(() =>
    this.permissions.can(this.corePermission())
      ? this.template
      : this.corePermissionElse(),
  );

  constructor() {
    const container = inject(ViewContainerRef);
    effect(() => {
      const shown = this.shown();
      untracked(() => {
        container.clear();
        if (shown) container.createEmbeddedView(shown);
      });
    });
  }
}
