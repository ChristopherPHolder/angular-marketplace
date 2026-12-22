import { Component, input } from '@angular/core';
import { Screen } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** What is drawn where, by the names in the style sheet. */
const SHAPES: Readonly<Record<Screen, readonly string[]>> = {
  phone: ['toolbar', 'one', 'two', 'chart', 'list'],
  desktop: ['toolbar', 'one', 'two', 'three', 'detail', 'chart', 'list'],
};

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-workspace-dashboard-grid-skeleton',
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
  styleUrl: './dashboard-grid-skeleton.scss',
})
export class DashboardGridSkeleton {
  readonly screen = input.required<Screen>();

  protected readonly shapes = SHAPES;
}
