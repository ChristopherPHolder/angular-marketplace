import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readSidebarOptions } from '../sidebar-options';

/** The main part first. What was beside it becomes a list of folded parts below. */
@Component({
  selector: 'layout-sidebar-phone',
  imports: [NgTemplateOutlet],
  template: `
    @if (items()[0]; as main) {
      <ng-container [ngTemplateOutlet]="main.content" />
    }
    <div class="aside">
      @for (item of beside(); track item.id) {
        <details [open]="settings().openOnPhone">
          <summary>{{ item.label }}</summary>
          <div class="content">
            <ng-container [ngTemplateOutlet]="item.content" />
          </div>
        </details>
      }
    </div>
  `,
  styleUrl: './sidebar-phone.scss',
  host: { '[style.--gap]': 'gap()' },
})
export class SidebarPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSidebarOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly beside = computed(() => this.items().slice(1));
}
