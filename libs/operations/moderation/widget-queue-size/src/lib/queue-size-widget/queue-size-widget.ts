import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ModerationStore } from '@marketplace/operations/moderation/data-access';
import { QueueSizeOptions, readQueueSizeOptions } from '../queue-size-options';

const HOUR = 3_600_000;

/** How many listings wait to be looked at, and whether one waits for too long. */
@Component({
  selector: 'operations-queue-size-widget',
  imports: [DatePipe, ErrorMessage, Link, LoadingState, MarketLink, TextPipe],
  templateUrl: './queue-size-widget.html',
  styleUrl: './queue-size-widget.scss',
})
export class QueueSizeWidget {
  private readonly store = inject(ModerationStore);
  private readonly widget = injectWidget<QueueSizeOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readQueueSizeOptions(this.widget.options);

  /** The first one is the one that has waited longest. */
  protected readonly queue = this.store.queue(() => ({ pageSize: 1 }));
  protected readonly waiting = computed(() => {
    if (!this.queue.hasValue()) return undefined;
    const { items, total } = this.queue.value();
    const since = items[0]?.publishedAt;
    const isLate =
      !!since && Date.now() - Date.parse(since) > this.options.tooLong * HOUR;
    return { total, since, isLate };
  });
}
