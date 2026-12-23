import {
  Component,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { Slots, WidgetPlacement } from '@marketplace/core/configuration/util';
import { WhenForm } from '@marketplace/core/layout/ui';
import { labelOf, missingOnPage, toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { Drawer } from '@marketplace/design-system/drawer';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import {
  PlacementForm,
  WidgetChoice,
} from '@marketplace/studio/widget-library/ui';
import { ArrangementParts } from '../arrangement-parts';
import { FallbackForm } from '../fallback-form/fallback-form';
import {
  Spot,
  addWidget,
  duplicate,
  groupAt,
  remove,
  replaceWidget,
  widgetAt,
} from '../spots';
import { settingsOf } from '../widget-settings';

/** Chooses a widget for a place, then says how it looks there. */
@Component({
  selector: 'studio-widget-drawer',
  imports: [
    Button,
    Drawer,
    FallbackForm,
    FormField,
    PlacementForm,
    Select,
    TextPipe,
    WhenForm,
    WidgetChoice,
  ],
  templateUrl: './widget-drawer.html',
  styleUrl: './widget-drawer.scss',
})
export class WidgetDrawer {
  private readonly texts = inject(Texts);

  /** What it is about. It is closed without one. */
  readonly spot = model<Spot>();
  readonly slots = input.required<Slots>();
  /** Every place of the template. */
  readonly places = input.required<readonly string[]>();
  readonly parts = input.required<ArrangementParts>();
  /** Then something can be only for some kinds of listing. */
  readonly forListings = input(false);
  readonly changed = output<Slots>();

  protected readonly placement = computed(() => {
    const spot = this.spot();
    return spot && widgetAt(this.slots(), spot);
  });
  protected readonly block = computed(() => {
    const placement = this.placement();
    return this.parts()
      .widgets()
      .find(({ name }) => name === placement?.widget);
  });
  protected readonly settings = settingsOf(
    () => this.placement()?.widget,
    this.parts,
  );
  protected readonly choices = computed(() =>
    this.spot() && !this.placement() ? this.parts().widgets() : [],
  );
  protected readonly heading = computed(() => {
    const placement = this.placement();
    if (!placement) return 'Choose a widget';
    return this.block()?.label ?? labelOf(placement);
  });
  /** Those it could work together with, as long as none of them is there. */
  protected readonly partners = computed(() => {
    const widget = this.placement()?.widget;
    const all = this.parts().widgets();
    const onPageOf = (name: string) =>
      all.find((one) => one.name === name)?.onPage;
    const keys = missingOnPage(this.slots(), onPageOf)
      .filter((one) => one.widget === widget)
      .map(({ key }) => key);
    return all
      .filter(({ onPage }) => onPage?.shares?.some((key) => keys.includes(key)))
      .map(({ label }) => this.texts.text(label))
      .join(', ');
  });
  protected readonly listingTypes = computed(() =>
    this.forListings() ? this.parts().listingTypes() : [],
  );
  protected readonly toWords = toWords;

  /** Its form opens next, because most widgets have something to choose. */
  protected add(widget: string): void {
    const spot = this.spot();
    if (!spot) return;
    const slots = addWidget(this.slots(), spot, { widget });
    this.changed.emit(slots);
    this.spot.set(lastIn(slots, spot));
  }

  protected set(changes: Partial<WidgetPlacement>): void {
    const placement = this.placement();
    if (placement) this.change({ ...placement, ...changes });
  }

  protected change(placement: WidgetPlacement): void {
    const spot = this.spot();
    if (spot) this.changed.emit(replaceWidget(this.slots(), spot, placement));
  }

  protected takeAway(): void {
    const spot = this.spot();
    if (spot) this.changed.emit(remove(this.slots(), spot));
    this.spot.set(undefined);
  }

  /** The same again behind it, and that one is open next. */
  protected repeat(): void {
    const spot = this.spot();
    if (spot?.index === undefined) return;
    this.changed.emit(duplicate(this.slots(), spot));
    this.spot.set({ ...spot, index: spot.index + 1 });
  }

  /** To the end of the first group there. */
  protected moveTo(slot: string): void {
    const spot = this.spot();
    const placement = this.placement();
    if (!spot || !placement || slot === spot.slot) return;
    const target = { slot, path: [0] };
    const slots = addWidget(remove(this.slots(), spot), target, placement);
    this.changed.emit(slots);
    this.spot.set(lastIn(slots, target));
  }
}

const lastIn = (slots: Slots, spot: Spot): Spot => ({
  ...spot,
  index: (groupAt(slots, spot)?.widgets.length ?? 1) - 1,
});
