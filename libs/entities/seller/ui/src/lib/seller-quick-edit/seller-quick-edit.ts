import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SELLER_KIND_OPTIONS,
  Seller,
} from '@marketplace/entities/seller/model';

/** The few things about one seller that change often, without its whole form. */
@Component({
  selector: 'entity-seller-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './seller-quick-edit.html',
  styleUrl: './seller-quick-edit.scss',
})
export class SellerQuickEdit {
  readonly seller = input.required<Seller>();
  /** Only what was changed. */
  readonly saved = output<Partial<Seller>>();

  private readonly start = computed(() => ({
    name: this.seller().name ?? '',
    kind: this.seller().kind ?? '',
    about: this.seller().about ?? '',
    legalName: this.seller().legalName ?? '',
    registrationNumber: this.seller().registrationNumber ?? '',
    contactEmail: this.seller().contactEmail ?? '',
    contactPhone: this.seller().contactPhone ?? '',
    city: this.seller().city ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly SELLER_KIND_OPTIONS = SELLER_KIND_OPTIONS;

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
      kind: draft['kind'] as Seller['kind'],
      about: String(draft['about']),
      legalName: String(draft['legalName']),
      registrationNumber: String(draft['registrationNumber']),
      contactEmail: String(draft['contactEmail']),
      contactPhone: String(draft['contactPhone']),
      city: String(draft['city']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
