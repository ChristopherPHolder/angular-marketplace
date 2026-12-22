import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  TemplateRef,
  Type,
  computed,
  input,
  viewChildren,
} from '@angular/core';
import { LayoutSlot } from '@marketplace/core/layout/util';

/** One thing to put in the layout: a slot or an item. */
export interface HostPart {
  readonly name: string;
  readonly only?: LayoutSlot['only'];
  /** Instead of a paragraph that says `the {name}`. */
  readonly component?: Type<unknown>;
}

export type LayoutOptions = Readonly<Record<string, unknown>>;

/** Gives a layout what the page would give it. */
@Component({
  selector: 'core-layout-host',
  imports: [NgComponentOutlet],
  template: `
    @for (part of parts(); track part.name) {
      <ng-template #content>
        @if (part.component) {
          <ng-container [ngComponentOutlet]="part.component" />
        } @else {
          <p>the {{ part.name }}</p>
        }
      </ng-template>
    }
    <ng-container
      [ngComponentOutlet]="layout()"
      [ngComponentOutletInputs]="inputs()"
    />
  `,
})
export class LayoutHost {
  readonly layout = input.required<Type<unknown>>();
  readonly fills = input.required<'slots' | 'items'>();
  readonly parts = input.required<readonly HostPart[]>();
  readonly options = input.required<LayoutOptions>();

  private readonly contents = viewChildren('content', { read: TemplateRef });
  protected readonly inputs = computed(() => {
    const filled = this.contents().map((content, index) => {
      const { name, only } = this.parts()[index];
      return { id: `item-${index}`, label: name, content, only };
    });
    const slots = Object.fromEntries(filled.map((one) => [one.label, one]));
    return {
      options: this.options(),
      ...(this.fills() === 'slots' ? { slots } : { items: filled }),
    };
  });
}
