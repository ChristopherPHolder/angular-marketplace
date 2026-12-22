import { Component, inject, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** As much of a frame or a template as it takes to choose it. */
export interface LayoutToChoose {
  /** What the choice becomes. */
  readonly value: string;
  readonly label: string;
}

/** One of several layouts. The page beside it shows at once what it looks like. */
@Component({
  selector: 'studio-layout-choice',
  imports: [TextPipe],
  template: `<fieldset [disabled]="disabled()">
    <legend>{{ label() | text }}</legend>
    <div class="layouts">
      @for (layout of layouts(); track layout.value) {
        <label>
          <input
            type="radio"
            [name]="name"
            [value]="layout.value"
            [checked]="layout.value === value()"
            (change)="value.set(layout.value)"
          />
          <span>{{ layout.label | text }}</span>
        </label>
      }
    </div>
  </fieldset>`,
  styleUrl: './layout-choice.scss',
})
export class LayoutChoice {
  readonly label = input.required<string>();
  readonly layouts = input.required<readonly LayoutToChoose[]>();
  readonly value = model<string>();
  readonly disabled = input(false);

  protected readonly name = inject(UniqueIds).next('studio-layout-choice');
}
