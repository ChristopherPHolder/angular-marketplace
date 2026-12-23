import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { SearchField } from '@marketplace/design-system/search-field';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { COMBINATION_CHECK } from '../combination-check-options';
import { Verdict, byWeight, partnersIn, worstOf } from '../judge';

const LOOKS = {
  good: { tone: 'success', text: 'These go together' },
  careful: { tone: 'warning', text: 'Possible, with care' },
  bad: { tone: 'danger', text: 'Don’t use these together' },
  unknown: { tone: 'info', text: 'Better ask the seller about this' },
} as const satisfies Record<Verdict, unknown>;

/** Somebody says what they use it with, and hears whether that works, and why. */
@Component({
  selector: 'product-combination-check-widget',
  imports: [Alert, Chip, ChipGroup, Frame, SearchField, TextPipe],
  templateUrl: './combination-check-widget.html',
  styleUrl: './combination-check-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class CombinationCheckWidget {
  protected readonly options = COMBINATION_CHECK.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.partners().length > 0,
  );

  protected readonly partners = computed(() =>
    partnersIn(this.listing.lines(this.options.field), this.options),
  );
  protected readonly asked = signal('');
  private readonly names = signal<readonly string[]>([]);
  /** What is picked stays in sight, whatever somebody searches for next. */
  protected readonly choices = computed(() => {
    const word = this.asked().trim().toLowerCase();
    return this.partners()
      .map(({ name }) => ({ name, isPicked: this.names().includes(name) }))
      .filter(
        ({ name, isPicked }) => isPicked || name.toLowerCase().includes(word),
      );
  });
  protected readonly picked = computed(() =>
    this.partners()
      .filter(({ name }) => this.names().includes(name))
      .sort(byWeight),
  );
  protected readonly answer = computed(() => {
    const worst = worstOf(this.picked());
    return worst && LOOKS[worst];
  });
  protected readonly looks = LOOKS;

  protected pick(name: string, isPicked: boolean): void {
    this.names.update((names) =>
      isPicked ? [...names, name] : names.filter((one) => one !== name),
    );
  }
}
