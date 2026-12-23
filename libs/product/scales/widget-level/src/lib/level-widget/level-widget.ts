import { Component, computed, inject, signal } from '@angular/core';
import { Gauge } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Scale } from '@marketplace/design-system/scale';
import { Select } from '@marketplace/design-system/select';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { LEVEL } from '../level-options';

/**
 * Where something stands on a few named levels, such as how hard it is. People
 * can say where they are, and read how far that is away.
 */
@Component({
  selector: 'product-level-widget',
  imports: [FormField, Frame, Gauge, Scale, Select, TextPipe],
  templateUrl: './level-widget.html',
  styleUrl: './level-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class LevelWidget {
  private readonly widget = injectWidget();
  private readonly texts = inject(Texts);
  protected readonly design = this.widget.design ?? 'steps';
  protected readonly options = LEVEL.read(this.widget.options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.current() >= 0,
  );

  private readonly levels = computed(() => {
    const { levels, field } = this.options;
    if (levels.length) return levels;
    const choices = this.listing.field(field)?.options ?? [];
    return choices.map((name) => ({ name, from: undefined, means: '' }));
  });
  /** Counted from 0, and -1 for something that isn't on it. */
  protected readonly current = computed(() => {
    const { field } = this.options;
    const levels = this.levels();
    const named = levels.findIndex(
      ({ name }) => name === this.listing.text(field),
    );
    const amount = this.listing.amount(field)?.value;
    if (named >= 0 || amount === undefined) return named;
    return levels.findLastIndex(({ from }) => (from ?? Infinity) <= amount);
  });
  /** The number behind the level, where the listing has one. */
  protected readonly measured = computed(() => {
    const amount = this.listing.amount(this.options.field);
    return amount && this.texts.amount(amount.value, amount.unit);
  });
  protected readonly step = computed(() => this.levels()[this.current()]);
  protected readonly names = computed(() =>
    this.levels().map(({ name }) => this.texts.text(name)),
  );

  /** The place of the level somebody chose, as the select keeps it. */
  protected readonly mine = signal('');
  protected readonly verdict = computed(() => {
    if (!this.mine()) return '';
    const away = this.current() - Number(this.mine());
    if (away === 0) return 'Just right for you';
    if (away === 1) return 'One step above where you are';
    return away > 1 ? 'Well above where you are' : 'Easy for you';
  });
}
