import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { MediaStore } from '@marketplace/listing/media/data-access';
import { View360Options, readView360Options } from '../view360-options';
import { View360Skeleton } from '../view360-skeleton/view360-skeleton';
import { View360Turning } from '../view360-turning';

/** Turns the thing around, picture by picture. */
@Component({
  selector: 'listing-view360-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    MediaImage,
    TextPipe,
    View360Skeleton,
    View360Turning,
  ],
  templateUrl: './view360-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !pictures().length))`,
  },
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
