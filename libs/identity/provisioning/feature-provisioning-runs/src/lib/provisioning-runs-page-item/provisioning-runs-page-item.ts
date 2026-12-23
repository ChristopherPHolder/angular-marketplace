import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { SyncRun } from '@marketplace/entities/sync-run/model';
import { SyncRunTitlePipe } from '@marketplace/entities/sync-run/ui';

/** Tells one of the sync runs from the others. */
@Component({
  selector: 'identity-provisioning-runs-page-item',
  imports: [Icon, MarketLink, SyncRunTitlePipe],
  template: `<span class="mark"><ds-icon name="link" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'identity/provisioning/provisioning-run/' + syncRun().id
        "
        >{{ syncRun() | syncRunTitle }}</a
      >
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class ProvisioningRunsPageItem {
  readonly syncRun = input.required<SyncRun>();
}
