import { NgComponentOutlet, NgTemplateOutlet } from '@angular/common';
import {
  Component,
  Signal,
  TemplateRef,
  Type,
  computed,
  input,
} from '@angular/core';
import { ReportFailure } from '@marketplace/core/widgets/ui';

/**
 * Draws a frame, page template or arrangement. Without one, or when it breaks,
 * its contents are still there: simply below each other.
 */
@Component({
  selector: 'core-layout-outlet',
  imports: [NgComponentOutlet, NgTemplateOutlet, ReportFailure],
  template: `
    @for (layout of layouts(); track layout.component) {
      @boundary {
        <ng-container
          [ngComponentOutlet]="layout.component"
          [ngComponentOutletInputs]="inputs()()"
        />
      }
      @error {
        <ng-container
          [coreReportFailure]="'layout ' + name()"
          [error]="$error"
        />
        <ng-container [ngTemplateOutlet]="plain" />
      }
    } @empty {
      <ng-container [ngTemplateOutlet]="plain" />
    }

    <ng-template #plain>
      @for (content of contents(); track content) {
        <div class="part" [attr.data-slot]="names()[$index]">
          <ng-container [ngTemplateOutlet]="content" />
        </div>
      }
    </ng-template>
  `,
  styles: `
    :host {
      display: contents;
    }
    .part + .part {
      margin-top: var(--part-gap, calc(var(--space, 4px) * 6));
    }
  `,
})
export class LayoutOutlet {
  readonly name = input.required<string>();
  readonly layout = input.required<Type<unknown> | undefined>();
  /**
   * What the layout gets: `slots` or `items`, and `options`. A signal, because
   * the templates in it know their names only after our parent was checked.
   */
  readonly inputs = input.required<Signal<Record<string, unknown>>>();
  readonly contents = input.required<readonly TemplateRef<unknown>[]>();
  /** Of the slots the contents are for, for whoever places them without a layout. */
  readonly names = input<readonly string[]>([]);

  /** One or none. A list, so another layout starts without the old one's error. */
  protected readonly layouts = computed(() => {
    const component = this.layout();
    return component ? [{ component }] : [];
  });
}
