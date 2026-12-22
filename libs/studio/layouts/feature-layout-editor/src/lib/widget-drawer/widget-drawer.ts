import {
  Component,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import {
  PageConfiguration,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import { labelOf, toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Drawer } from '@marketplace/design-system/drawer';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { WidgetLibraryStore } from '@marketplace/studio/widget-library/data-access';
import {
  PlacementForm,
  WidgetChoice,
} from '@marketplace/studio/widget-library/ui';
import {
  Spot,
  addWidget,
  removeWidget,
  replaceWidget,
  widgetAt,
} from '../spots';

type Slots = PageConfiguration['slots'];

/** Chooses a widget for a place, then says how it looks there. */
@Component({
  selector: 'studio-widget-drawer',
  imports: [
    Button,
    Drawer,
    FormField,
    PlacementForm,
    Select,
    TextPipe,
    WidgetChoice,
  ],
  templateUrl: './widget-drawer.html',
  styleUrl: './widget-drawer.scss',
})
export class WidgetDrawer {
  private readonly library = inject(WidgetLibraryStore);

  /** What it is about. It is closed without one. */
  readonly spot = model<Spot>();
  readonly slots = input.required<Slots>();
  /** Every place of the template. */
  readonly places = input.required<readonly string[]>();
  readonly changed = output<Slots>();

  protected readonly placement = computed(() => {
    const spot = this.spot();
    return spot && widgetAt(this.slots(), spot);
  });
  protected readonly block = computed(() => {
    const placement = this.placement();
    return placement && this.library.find(placement.widget);
  });
  protected readonly settings = this.library.settings(
    () => this.placement()?.widget,
  );
  protected readonly choices = computed(() =>
    this.spot() && !this.placement()
      ? (this.library.widgets() ?? []).map((widget) => ({
          ...widget,
          isOff: !this.library.isOn(widget),
          uses: this.library.uses().get(widget.name)?.length,
        }))
      : [],
  );
  protected readonly heading = computed(() => {
    const placement = this.placement();
    if (!placement) return 'Choose a widget';
    return this.block()?.label ?? labelOf(placement);
  });
  protected readonly toWords = toWords;

  /** Its form opens next, because most widgets have something to choose. */
  protected add(widget: string): void {
    const spot = this.spot();
    if (!spot) return;
    const slots = addWidget(this.slots(), spot, { widget });
    this.changed.emit(slots);
    const widgets = slots[spot.slot][spot.section].widgets;
    this.spot.set({ ...spot, index: widgets.length - 1 });
  }

  protected change(placement: WidgetPlacement): void {
    const spot = this.spot();
    if (spot) this.changed.emit(replaceWidget(this.slots(), spot, placement));
  }

  protected remove(): void {
    const spot = this.spot();
    if (spot) this.changed.emit(removeWidget(this.slots(), spot));
    this.spot.set(undefined);
  }

  /** To the end of the first group there. */
  protected moveTo(slot: string): void {
    const spot = this.spot();
    const placement = this.placement();
    if (!spot || !placement || slot === spot.slot) return;
    const target = { slot, section: 0 };
    const slots = addWidget(
      removeWidget(this.slots(), spot),
      target,
      placement,
    );
    this.changed.emit(slots);
    this.spot.set({ ...target, index: slots[slot][0].widgets.length - 1 });
  }
}
