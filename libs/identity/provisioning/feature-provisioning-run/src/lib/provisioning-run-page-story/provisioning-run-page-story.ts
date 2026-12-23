import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SyncRun } from '@marketplace/entities/sync-run/model';

/** What there is to know about this sync run. */
@Component({
  selector: 'identity-provisioning-run-page-story',
  imports: [TextPipe],
  template: `@if (syncRun().problem; as problem) {
    <section>
      <h2>{{ 'What went wrong' | text }}</h2>
      <p>{{ problem }}</p>
    </section>
  } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class ProvisioningRunPageStory {
  readonly syncRun = input.required<SyncRun>();
}
