import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { OfflineQueue } from '@marketplace/core/offline/util';
import { Banner } from '@marketplace/design-system/banner';
import { Button } from '@marketplace/design-system/button';

/** Says that the connection is gone, and what happens with somebody's changes. */
@Component({
  selector: 'core-offline-banner',
  imports: [Banner, Button, TextPipe],
  templateUrl: './offline-banner.html',
})
export class OfflineBanner {
  protected readonly queue = inject(OfflineQueue);

  protected readonly explanation = computed(() => {
    const count = this.queue.waiting().length;
    if (count === 0) return 'You can keep looking at what is already here.';
    return count === 1
      ? 'Your last change is sent when you are back.'
      : 'Your last {count} changes are sent when you are back.';
  });
}
