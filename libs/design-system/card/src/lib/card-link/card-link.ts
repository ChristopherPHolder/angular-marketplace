import { Component } from '@angular/core';

/**
 * The link of a card, which makes the whole card react to a click.
 * Screen readers still hear only its own text, and buttons that are positioned
 * above it keep working.
 */
@Component({
  // It has to be the native link, so routerLink and the browser know it.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'a[dsCardLink]',
  template: `<ng-content />`,
  styles: `
    :host {
      border-radius: var(--radius);
      outline: none;
      color: inherit;
      text-decoration: none;
    }

    :host::after {
      position: absolute;
      z-index: 1;
      border-radius: inherit;
      content: '';
      inset: 0;
    }

    :host(:focus-visible)::after {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }
  `,
})
export class CardLink {}
