import { Component, computed, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { MediaStore } from '@marketplace/listing/media/data-access';
import { View360Options, readView360Options } from '../view360-options';
import { View360Turning } from '../view360-turning';

/** Turns the thing around, picture by picture. */
@Component({
  selector: 'listing-view360-widget',
  imports: [Button, MediaImage, TextPipe, View360Turning, WidgetFrame],
  templateUrl: './view360-widget.html',
  styles: `
    :host {
      display: block;
    }
    .frame {
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-border);
      cursor: grab;
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin-block-start: calc(var(--space) * 3);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class View360Widget {
  private readonly widget = injectWidget<View360Options>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MediaStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readView360Options(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly pictures = computed((): readonly Picture[] =>
    this.listing.hasValue() ? (this.listing.value()?.pictures ?? []) : [],
  );
  protected readonly side = signal(0);

  protected turn(by: number): void {
    const count = this.pictures().length;
    this.side.update((side) => (side + by + count) % count);
  }
}
