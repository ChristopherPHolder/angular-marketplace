import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { GAP_SIZES, readStackOptions } from '../stack-options';

/** Widgets below each other. A long stack can fold, so the end of the page stays near. */
@Component({
  selector: 'layout-stack-phone',
  imports: [NgTemplateOutlet, TextPipe],
  template: `
    @for (item of items(); track item.id; let index = $index) {
      <div class="item" [hidden]="index >= shown()">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
    @if (folded(); as count) {
      <button type="button" (click)="unfolded.set(true)">
        {{ 'Show {count} more' | text: { count } }}
      </button>
    }
  `,
  styleUrl: './stack-phone.scss',
  host: { '[style.--gap]': 'gap()', '[class.dividers]': 'settings().dividers' },
})
export class StackPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStackOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly unfolded = signal(false);
  protected readonly shown = computed(() => {
    const { foldAfter } = this.settings();
    return this.unfolded() || !foldAfter ? this.items().length : foldAfter;
  });
  protected readonly folded = computed(() =>
    Math.max(0, this.items().length - this.shown()),
  );
}
