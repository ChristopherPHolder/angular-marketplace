import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** No room for panes next to each other: a switch at the bottom shows one at a time. */
@Component({
  selector: 'layout-resizable-panes-phone',
  imports: [NgTemplateOutlet, TextPipe],
  template: `
    @for (item of items(); track item.id) {
      <section [attr.aria-label]="item.label" [hidden]="$index !== current()">
        <ng-container [ngTemplateOutlet]="item.content" />
      </section>
    }
    @if (items().length > 1) {
      <div class="switch" role="group" [attr.aria-label]="'Show' | text">
        @for (item of items(); track item.id) {
          <button
            type="button"
            [attr.aria-pressed]="$index === current()"
            (click)="chosen.set($index)"
          >
            {{ item.label }}
          </button>
        }
      </div>
    }
  `,
  styleUrl: './resizable-panes-phone.scss',
})
export class ResizablePanesPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  /** Widths mean nothing here. Every arrangement takes options, so this one does too. */
  readonly options = input<Options>({});

  protected readonly chosen = signal(0);
  protected readonly current = computed(() =>
    Math.min(this.chosen(), Math.max(0, this.items().length - 1)),
  );
}
