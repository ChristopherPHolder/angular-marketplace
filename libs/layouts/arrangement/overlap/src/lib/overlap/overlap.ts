import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { LayoutItem } from '@marketplace/core/layout/util';
import {
  OVERLAPS,
  OVERLAP_DEFAULTS,
  readOverlapOptions,
} from '../overlap-options';

/**
 * The first widget is large, and the others lie over its side.
 * Without room for that they are pulled up over its lower edge.
 */
@Component({
  selector: 'layout-overlap',
  imports: [NgTemplateOutlet],
  template: `
    <div
      [class]="['layers', options().side, 'at-' + options().align]"
      [class.framed]="options().framed"
      [style.--columns]="overlap().columns"
      [style.--pixels.px]="overlap().pixels"
    >
      @if (items()[0]; as below) {
        <div class="below">
          <ng-container [ngTemplateOutlet]="below.content" />
        </div>
      }
      @if (onTop().length) {
        <div class="on-top">
          @for (item of onTop(); track item.id) {
            <div class="card">
              <ng-container [ngTemplateOutlet]="item.content" />
            </div>
          }
        </div>
      }
    </div>
  `,
  styleUrl: './overlap.scss',
})
export class Overlap {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(OVERLAP_DEFAULTS, { transform: readOverlapOptions });

  protected readonly overlap = computed(() => OVERLAPS[this.options().overlap]);
  protected readonly onTop = computed(() => this.items().slice(1));
}
