import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAPS, STACK_DEFAULTS, readStackOptions } from '../stack-options';

/** Widgets below each other. In a narrow place a long stack can fold, so the end of the page stays near. */
@Component({
  selector: 'layout-stack',
  imports: [NgTemplateOutlet, TextPipe],
  template: `
    <div
      class="stack"
      [class]="options().width"
      [class.dividers]="options().dividers"
      [style.--gap]="gaps[options().gap]"
    >
      @for (item of items(); track item.id) {
        <div
          class="item"
          [class.folded]="isFolded() && $index >= options().foldAfter"
        >
          <ng-container [ngTemplateOutlet]="item.content" />
        </div>
      }
      @if (isFolded()) {
        <button type="button" (click)="isUnfolded.set(true)">
          {{
            'Show {count} more'
              | text: { count: items().length - options().foldAfter }
          }}
        </button>
      }
    </div>
  `,
  styleUrl: './stack.scss',
})
export class Stack {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(STACK_DEFAULTS, { transform: readStackOptions });

  protected readonly gaps = GAPS;
  protected readonly isUnfolded = signal(false);
  /** CSS only acts on it in a narrow place. */
  protected readonly isFolded = computed(() => {
    const { foldAfter } = this.options();
    return (
      !this.isUnfolded() && foldAfter > 0 && foldAfter < this.items().length
    );
  });
}
