import { Component, computed, inject, input, output } from '@angular/core';
import { labelOf, toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LayoutHint } from '@marketplace/studio/layouts/data-access';
import { Spot } from '@marketplace/studio/layouts/ui';
import { WidgetLibraryStore } from '@marketplace/studio/widget-library/data-access';

/** What people won’t see, or see twice, with the way to it. */
@Component({
  selector: 'studio-layout-hints',
  imports: [Alert, Button, TextPipe],
  template: `@if (rows().length) {
    <ds-alert tone="warning">
      <ul>
        @for (row of rows(); track $index) {
          <li>
            {{ row.text }}
            @if (row.isThere) {
              <button
                dsButton
                type="button"
                variant="ghost"
                size="small"
                [attr.aria-label]="
                  row.widget
                    ? ('Open {widget}' | text: { widget: row.widget })
                    : ('Open the group' | text)
                "
                (click)="opened.emit(row.spot)"
              >
                {{ 'Open it' | text }}
              </button>
            }
          </li>
        }
      </ul>
    </ds-alert>
  }`,
  styles: `
    ul {
      display: grid;
      gap: var(--space);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class LayoutHints {
  readonly hints = input.required<readonly LayoutHint[]>();
  /** Those the template has. Elsewhere there is nothing to open. */
  readonly places = input.required<readonly string[]>();
  readonly opened = output<Spot>();

  private readonly library = inject(WidgetLibraryStore);
  private readonly texts = inject(Texts);

  protected readonly rows = computed(() =>
    this.hints().map(({ text, widget, slot, path, index }) => {
      const label =
        widget === undefined
          ? ''
          : (this.library.find(widget)?.label ?? labelOf({ widget }));
      const name = this.texts.text(label);
      return {
        text: this.texts.text(text, {
          widget: name,
          place: this.texts.text(toWords(slot)),
        }),
        widget: name,
        isThere: this.places().includes(slot),
        spot: { slot, path, index },
      };
    }),
  );
}
