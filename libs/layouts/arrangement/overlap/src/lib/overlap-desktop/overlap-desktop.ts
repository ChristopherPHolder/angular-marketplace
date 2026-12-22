import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { OVERLAP_ON_DESKTOP, readOverlapOptions } from '../overlap-options';

/** The first widget is large, and the others lie over its side. */
@Component({
  selector: 'layout-overlap-desktop',
  imports: [NgTemplateOutlet],
  template: `
    <div class="layers" [class]="[settings().side, 'at-' + settings().align]">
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
  styleUrl: './overlap-desktop.scss',
  host: {
    '[style.--overlap]': 'overlap()',
    '[class.framed]': 'settings().framed',
  },
})
export class OverlapDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readOverlapOptions(this.options()),
  );
  protected readonly overlap = computed(
    () => OVERLAP_ON_DESKTOP[this.settings().overlap],
  );
  protected readonly onTop = computed(() => this.items().slice(1));
}
