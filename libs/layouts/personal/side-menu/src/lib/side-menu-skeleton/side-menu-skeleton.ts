import { Component, input } from '@angular/core';
import { Screen } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** What is drawn where, by the names in the style sheet. */
const SHAPES: Readonly<Record<Screen, readonly string[]>> = {
  phone: ['header', 'menu', 'main'],
  desktop: ['header', 'menu', 'main'],
};

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-personal-side-menu-skeleton',
  imports: [TextPipe],
  template: `
    <section aria-busy="true" [attr.aria-label]="'Loading the page' | text">
      <div aria-hidden="true" [class]="screen()">
        @for (shape of shapes[screen()]; track shape) {
          <span [class]="shape" [style.grid-area]="shape"></span>
        }
      </div>
    </section>
  `,
  styleUrl: './side-menu-skeleton.scss',
})
export class SideMenuSkeleton {
  readonly screen = input.required<Screen>();

  protected readonly shapes = SHAPES;
}
