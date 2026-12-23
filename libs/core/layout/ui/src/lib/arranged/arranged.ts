import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  TemplateRef,
  computed,
  contentChild,
  inject,
  input,
  resource,
  viewChildren,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem, LayoutRegistry } from '@marketplace/core/layout/util';
import { LayoutOutlet } from '../layout-outlet/layout-outlet';
import { LayoutPart } from '../layout-outlet/layout-part';

/** Something to place, and what an arrangement may call it, such as on a tab. */
export interface ArrangedItem {
  readonly id: string;
  readonly label: string;
}

/**
 * Anything at all in one of the market's arrangements, for content that isn't
 * made of widgets:
 *
 * ```html
 * <core-arranged like="columns" [options]="{ columns: 3 }" [items]="parts()">
 *   <ng-template let-part>…</ng-template>
 * </core-arranged>
 * ```
 *
 * The arrangement loads when it is needed. Until then the items are below each
 * other.
 */
@Component({
  selector: 'core-arranged',
  imports: [LayoutOutlet, LayoutPart, NgTemplateOutlet],
  template: `
    @for (item of items(); track item.id) {
      <ng-template [coreLayoutPart]="item">
        <ng-container
          [ngTemplateOutlet]="content()"
          [ngTemplateOutletContext]="{ $implicit: item }"
        />
      </ng-template>
    }
    <core-layout-outlet
      [name]="'arrangement/' + like()"
      [layout]="layout()"
      [inputs]="inputs"
      [contents]="contents()"
    />
  `,
  styles: ':host { display: block; min-width: 0; }',
})
export class Arranged<Item extends ArrangedItem> {
  private readonly layouts = inject(LayoutRegistry);

  /** The name of the arrangement. */
  readonly like = input.required<string>();
  readonly options = input<Options>({});
  readonly items = input.required<readonly Item[]>();

  protected readonly content =
    contentChild.required<TemplateRef<{ $implicit: Item }>>(TemplateRef);
  private readonly parts = viewChildren<LayoutPart<Item>>(LayoutPart);

  private readonly loaded = resource({
    params: this.like,
    loader: ({ params }) => this.layouts.load('arrangement', params),
  });
  protected readonly layout = computed(
    () =>
      this.layouts.find('arrangement', this.like()) ??
      (this.loaded.hasValue() ? this.loaded.value() : undefined),
  );
  protected readonly inputs = computed(() => ({
    items: this.parts().map(({ template, coreLayoutPart }): LayoutItem => {
      const { id, label } = coreLayoutPart();
      return { id, label, content: template };
    }),
    options: this.options(),
  }));
  protected readonly contents = computed(() =>
    this.parts().map(({ template }) => template),
  );
}
