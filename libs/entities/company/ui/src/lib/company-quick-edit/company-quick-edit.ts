import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  COMPANY_INDUSTRY_OPTIONS,
  Company,
} from '@marketplace/entities/company/model';

/** The few things about one company that change often, without its whole form. */
@Component({
  selector: 'entity-company-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './company-quick-edit.html',
  styleUrl: './company-quick-edit.scss',
})
export class CompanyQuickEdit {
  readonly company = input.required<Company>();
  /** Only what was changed. */
  readonly saved = output<Partial<Company>>();

  private readonly start = computed(() => ({
    name: this.company().name ?? '',
    taxNumber: this.company().taxNumber ?? '',
    industry: this.company().industry ?? '',
    city: this.company().city ?? '',
    note: this.company().note ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly COMPANY_INDUSTRY_OPTIONS = COMPANY_INDUSTRY_OPTIONS;

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      name: String(draft['name']),
      taxNumber: String(draft['taxNumber']),
      industry: draft['industry'] as Company['industry'],
      city: String(draft['city']),
      note: String(draft['note']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
