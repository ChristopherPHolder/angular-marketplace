import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { injectListing } from '@marketplace/product/basics/data-access';
import { CellPipe, Frame } from '@marketplace/product/basics/ui';
import { PROGRAMME } from '../programme-options';
import { minutesIn, programmeParts } from '../programme-parts';

/** What comes after what, how long it takes and when it is: a concert, a course. */
@Component({
  selector: 'product-programme-widget',
  imports: [CellPipe, Frame, NgTemplateOutlet, TextPipe],
  templateUrl: './programme-widget.html',
  styleUrl: './programme-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class ProgrammeWidget {
  private readonly texts = inject(Texts);
  protected readonly options = PROGRAMME.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.parts().length > 0,
  );

  protected readonly parts = computed(() =>
    programmeParts(
      this.listing.lines(this.options.field),
      this.options,
      minutesIn(this.listing.text(this.options.startsAt)),
    ),
  );
  protected readonly minutes = computed(() =>
    this.parts().reduce((sum, part) => sum + part.minutes, 0),
  );
  protected readonly count = computed(() =>
    this.parts().reduce((sum, { items }) => sum + items.length, 0),
  );

  /** Short enough to read without opening anything. */
  protected readonly isShort = computed(() => this.count() <= 12);

  protected length(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const rest = Math.round(minutes % 60);
    if (!hours) return this.texts.text('{minutes} min', { minutes: rest });
    return rest
      ? this.texts.text('{hours} h {minutes} min', { hours, minutes: rest })
      : this.texts.text('{hours} h', { hours });
  }

  /** The way people write a time of day where the market is. */
  protected clock(minutes: number): string {
    return new Intl.DateTimeFormat(this.texts.language(), {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'UTC',
    }).format(new Date(minutes * 60_000));
  }
}
