import { Component, input } from '@angular/core';
import { ChoicePipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SyncRun,
} from '@marketplace/entities/sync-run/model';

/** Everything on record about it. */
@Component({
  selector: 'identity-provisioning-run-page-facts',
  imports: [ChoicePipe, TextPipe],
  template: `<h2>{{ 'At a glance' | text }}</h2>
    @let shown = syncRun();
    <dl>
      <div>
        <dt>{{ 'Direction' | text }}</dt>
        <dd>{{ shown.direction | choice: directionOptions }}</dd>
      </div>
    </dl>`,
  styles: `
    :host {
      display: block;
    }
    :host(:not(:first-child)) {
      margin-block-start: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      column-gap: calc(var(--space) * 8);
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      min-inline-size: 0;
      margin: 0;
      overflow-wrap: anywhere;
      text-align: end;
    }
  `,
})
export class ProvisioningRunPageFacts {
  readonly syncRun = input.required<SyncRun>();
  protected readonly directionOptions = SYNC_RUN_DIRECTION_OPTIONS;
}
