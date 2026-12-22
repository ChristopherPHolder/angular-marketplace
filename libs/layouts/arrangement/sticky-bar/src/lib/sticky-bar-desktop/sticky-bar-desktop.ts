import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceOnPage } from '../place-on-page';
import { readStickyBarOptions } from '../sticky-bar-options';

/** A low bar over the full width, with all widgets in one row. */
@Component({
  selector: 'layout-sticky-bar-desktop',
  imports: [NgTemplateOutlet, PlaceOnPage, TextPipe],
  template: `
    @if (!isClosed()) {
      <div #place="layoutPlaceOnPage" [layoutPlaceOnPage]="settings().edge">
        <div
          class="bar"
          [class]="settings().edge"
          [class.stuck]="place.isStuck()"
        >
          <div class="row">
            @for (item of items(); track item.id) {
              <div class="item">
                <ng-container [ngTemplateOutlet]="item.content" />
              </div>
            }
            @if (settings().closable) {
              <button
                type="button"
                [attr.aria-label]="'Close' | text"
                (click)="isClosed.set(true)"
              >
                ×
              </button>
            }
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: './sticky-bar-desktop.scss',
})
export class StickyBarDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStickyBarOptions(this.options()),
  );
  protected readonly isClosed = signal(false);
}
