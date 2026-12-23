import { Component, computed, inject } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import {
  AmountPipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { AskForOffer, PricedChoice } from '@marketplace/services/overview/ui';
import { PaperworkStore } from '@marketplace/services/paperwork/data-access';
import { NeededPapers } from '@marketplace/services/paperwork/ui';
import {
  PAPERWORK_JOBS,
  addWorkingDays,
  paperworkJob,
} from '@marketplace/services/paperwork/util';
import { toDay } from '@marketplace/toolkit/dates';

/** Somebody else stands in line: which job, what it costs, and what they need from you. */
@Component({
  selector: 'services-paperwork-help-page',
  imports: [
    AmountPipe,
    AskForOffer,
    DatePipe,
    ListingRow,
    NeededPapers,
    PageHeading,
    PageLayout,
    PageSection,
    PricedChoice,
    Slot,
    TextPipe,
    WithSummary,
  ],
  templateUrl: './paperwork-help-page.html',
  styleUrl: './paperwork-help-page.scss',
})
export class PaperworkHelpPage {
  private readonly store = inject(PaperworkStore);
  private readonly today = toDay(new Date());

  private readonly address = injectAddressValues(
    () => ({ listing: '', job: PAPERWORK_JOBS[0].id }),
    (values) => ({ ...values, job: paperworkJob(values.job).id }),
  );
  private readonly listing = this.store.listing(
    () => this.address.values().listing || undefined,
  );
  protected readonly item = computed(() =>
    this.listing.hasValue() ? this.listing.value() : undefined,
  );
  protected readonly job = computed(() =>
    paperworkJob(this.address.values().job),
  );
  protected readonly readyOn = computed(() =>
    addWorkingDays(this.today, this.job().days),
  );
  protected readonly jobs = PAPERWORK_JOBS.map(({ id, name, price, days }) => ({
    value: id,
    label: name,
    text: days > 5 ? 'Takes about two weeks' : 'Done within a week',
    price,
  }));
  protected readonly asking = new Attempt();

  constructor() {
    describePage(() => ({
      title: 'Help with the papers',
      description:
        'Offices, forms and stamps: what it costs, what we need, and when it is done.',
    }));
  }

  protected choose(job: string): void {
    this.address.change({ job });
  }

  protected ask(): Promise<boolean> {
    return this.asking.run(() =>
      this.store.ask(this.job().id, this.item()?.id),
    );
  }
}
