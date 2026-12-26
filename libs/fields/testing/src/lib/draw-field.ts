import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AttributeDefinition } from '@marketplace/core/catalog/util';

/** Draws the components of a type, the way `core-field` does on a page. */
export function drawField(attribute: AttributeDefinition) {
  return {
    show(
      component: Type<unknown>,
      start: unknown,
      changes: Partial<AttributeDefinition> = {},
    ) {
      const value = signal(start);
      const { nativeElement } = TestBed.createComponent(component, {
        bindings: [
          inputBinding('attribute', () => ({ ...attribute, ...changes })),
          inputBinding('value', value),
        ],
      });
      const element = nativeElement as HTMLElement;
      return {
        value,
        read: () => element.textContent.replace(/\s+/g, ' ').trim(),
      };
    },
    /** Hands every change back in, as a form does. */
    edit(
      component: Type<unknown>,
      start?: unknown,
      changes: Partial<AttributeDefinition> = {},
    ) {
      const value = signal(start);
      const changed = vi.fn();
      TestBed.createComponent(component, {
        bindings: [
          inputBinding('attribute', () => ({ ...attribute, ...changes })),
          inputBinding('value', value),
          outputBinding('valueChange', (next) => {
            value.set(next);
            changed(next);
          }),
        ],
      });
      return changed;
    },
  };
}
