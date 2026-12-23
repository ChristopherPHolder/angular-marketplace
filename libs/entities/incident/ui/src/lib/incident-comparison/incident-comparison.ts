import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
  Incident,
} from '@marketplace/entities/incident/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { IncidentTitlePipe } from '../incident-title-pipe';

/** Up to four incidents next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-incident-comparison',
  imports: [DatePipe, IncidentTitlePipe, MarketLink, TextPipe],
  templateUrl: './incident-comparison.html',
  styleUrl: './incident-comparison.scss',
})
export class IncidentComparison {
  readonly incidents = input.required<readonly Incident[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.incidents()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.incidents().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({}));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Incident): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly INCIDENT_SEVERITY_OPTIONS = INCIDENT_SEVERITY_OPTIONS;
  protected readonly INCIDENT_AREA_OPTIONS = INCIDENT_AREA_OPTIONS;
}
