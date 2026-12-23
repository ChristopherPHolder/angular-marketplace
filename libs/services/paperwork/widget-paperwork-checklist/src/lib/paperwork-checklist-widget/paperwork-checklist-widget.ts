import { Component, computed, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { paperworkJob } from '@marketplace/services/paperwork/util';
import {
  PaperworkChecklistOptions,
  readPaperworkChecklistOptions,
} from '../paperwork-checklist-options';

/** What to have together before somebody goes to an office, and who goes for them. */
@Component({
  selector: 'services-paperwork-checklist-widget',
  imports: [AmountPipe, Button, Checkbox, MarketLink, TextPipe],
  template: `
    @if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ul>
      @for (need of job.needs; track need) {
        <li>
          <ds-checkbox
            [checked]="ready().includes(need)"
            (checkedChange)="toggle(need)"
            >{{ need | text }}</ds-checkbox
          >
        </li>
      }
    </ul>
    <p aria-live="polite">
      @if (isComplete()) {
        {{ 'You have everything. The office takes it from here.' | text }}
      } @else {
        @let price = job.price | amount: 'money';
        {{
          'No time for the office? We go there for {price}.' | text: { price }
        }}
      }
    </p>
    <a
      dsButton
      variant="secondary"
      coreMarketLink="services/paperwork"
      [marketLinkParams]="{ job: job.id, listing: listingId }"
      >{{ 'Let us do it' | text }}</a
    >
  `,
  styleUrl: './paperwork-checklist-widget.scss',
})
export class PaperworkChecklistWidget {
  private readonly widget = injectWidget<PaperworkChecklistOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readPaperworkChecklistOptions(
    this.widget.options,
  );
  protected readonly job = paperworkJob(this.options.job);
  protected readonly listingId = this.widget.context['listingId'];

  protected readonly ready = signal<readonly string[]>([]);
  protected readonly isComplete = computed(
    () => this.ready().length === this.job.needs.length,
  );

  protected toggle(need: string): void {
    this.ready.update((ready) =>
      ready.includes(need)
        ? ready.filter((one) => one !== need)
        : [...ready, need],
    );
  }
}
