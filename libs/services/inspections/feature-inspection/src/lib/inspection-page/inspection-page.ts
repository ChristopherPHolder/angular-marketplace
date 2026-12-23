import { Component, computed, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { FileSaver } from '@marketplace/core/reporting/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { InspectionStore } from '@marketplace/services/inspections/data-access';
import { calendarFile } from '@marketplace/toolkit/dates';
import { InspectionResult } from '../inspection-result/inspection-result';

const A_DAY = 86_400_000;

/** One visit: when it is, and once it was, what they found. */
@Component({
  selector: 'services-inspection-page',
  imports: [
    Alert,
    Button,
    DatePipe,
    InspectionResult,
    LoadFailure,
    LoadingState,
    MoneyPipe,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
    TimePipe,
  ],
  templateUrl: './inspection-page.html',
  styleUrl: './inspection-page.scss',
})
export class InspectionPage {
  private readonly store = inject(InspectionStore);
  private readonly files = inject(FileSaver);
  private readonly id = injectRouteId();
  private readonly now = Date.now();

  protected readonly found = this.store.inspection(this.id);
  protected readonly visit = computed(() =>
    this.found.hasValue() ? this.found.value() : undefined,
  );
  protected readonly state = computed(() => {
    const visit = this.visit();
    if (!visit || ['cancelled', 'declined'].includes(visit.status)) {
      return 'cancelled';
    }
    if (Date.parse(visit.endsAt) <= this.now) return 'over';
    const isSoon = Date.parse(visit.startsAt) - this.now < A_DAY;
    return isSoon ? 'soon' : 'planned';
  });
  protected readonly report = this.store.report(() =>
    this.visit() && this.state() === 'over' ? this.id() : undefined,
  );
  protected readonly listing = this.store.listing(
    () => this.visit()?.listingId,
  );
  protected readonly item = computed(() =>
    this.listing.hasValue() ? this.listing.value() : undefined,
  );
  protected readonly cancelling = new Attempt();

  constructor() {
    describePage(() => ({
      title: this.visit()?.listingName ?? 'Inspection',
      description: 'When we have a look, and what we found.',
      isPrivate: true,
    }));
  }

  protected saveDay(): void {
    const visit = this.visit();
    if (!visit) return;
    this.files.save(
      'inspection.ics',
      calendarFile({ ...visit, title: visit.listingName, text: visit.note }),
      'text/calendar',
    );
  }

  protected cancel(): Promise<boolean> {
    return this.cancelling.run(async () => {
      this.found.set(await this.store.cancel(this.id() ?? ''));
    });
  }
}
