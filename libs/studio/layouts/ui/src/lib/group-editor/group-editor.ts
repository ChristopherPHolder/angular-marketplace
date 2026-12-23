import {
  Component,
  computed,
  inject,
  input,
  output,
  resource,
} from '@angular/core';
import {
  OF_THE_LISTING,
  Section,
  Slots,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import { LayoutSettings } from '@marketplace/core/layout/ui';
import { labelOf, toWords, whenInWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { DragHandle, DropPlace } from '@marketplace/design-system/drag-drop';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Select } from '@marketplace/design-system/select';
import { ArrangementParts } from '../arrangement-parts';
import { Spot, canHoldGroups, duplicate, remove, replaceGroup } from '../spots';

/**
 * Widgets that stand together, how they are arranged, and in which order. A
 * group can hold others, each with an editor of its own.
 */
@Component({
  selector: 'studio-group-editor',
  imports: [
    Badge,
    Button,
    DragHandle,
    DropPlace,
    FormField,
    Icon,
    LayoutSettings,
    Select,
    TextPipe,
  ],
  templateUrl: './group-editor.html',
  styleUrl: './group-editor.scss',
})
export class GroupEditor {
  private readonly texts = inject(Texts);

  readonly group = input.required<Section>();
  /** Where the group stands. */
  readonly at = input.required<Spot>();
  readonly parts = input.required<ArrangementParts>();
  readonly locked = input(false);

  readonly changed = output<Section>();
  readonly removed = output<void>();
  readonly duplicated = output<void>();
  /** To choose one more. */
  readonly added = output<Spot>();
  /** The widget or the group somebody wants to change. */
  readonly opened = output<Spot>();

  protected readonly options = resource({
    params: () => ({
      parts: this.parts(),
      arrangement: this.isForTheListing() ? undefined : this.group().arrange,
    }),
    loader: async ({ params: { parts, arrangement } }) =>
      arrangement === undefined ? undefined : parts.optionsOf(arrangement),
  });
  protected readonly toWords = toWords;
  /** It only marks where the kind of listing adds its own. */
  protected readonly isForTheListing = computed(
    () => this.group().arrange === OF_THE_LISTING,
  );
  protected readonly isKnown = computed(() =>
    this.parts()
      .arrangements()
      .some(({ name }) => name === this.group().arrange),
  );
  protected readonly name = computed(() =>
    this.texts.text('Group {number} in {place}', {
      number: this.at()
        .path.map((step) => step + 1)
        .join('.'),
      place: this.texts.text(toWords(this.at().slot)),
    }),
  );
  protected readonly rows = computed(() =>
    this.group().widgets.map((placement, index) => ({
      placement,
      name: this.texts.text(this.labelOf(placement)),
      at: { ...this.at(), index },
      isHidden: this.find(placement)?.isOff,
      when: whenInWords(placement.when),
    })),
  );
  protected readonly end = computed(
    (): Spot => ({ ...this.at(), index: this.group().widgets.length }),
  );

  protected readonly inside = computed(() =>
    (this.group().sections ?? []).map((group, index) => ({
      group,
      at: this.placeInside(index),
    })),
  );
  protected readonly nextInside = computed(() =>
    this.placeInside(this.inside().length),
  );
  protected readonly canHoldGroups = computed(() => canHoldGroups(this.at()));
  protected readonly when = computed(() => whenInWords(this.group().when));

  /** Options belong to an arrangement, so another one starts without. */
  protected arrange(arrange: string): void {
    this.changed.emit({ ...this.group(), arrange, options: undefined });
  }

  protected change(changes: Partial<Section>): void {
    this.changed.emit({ ...this.group(), ...changes });
  }

  /** Those inside are changed like any group of a page. */
  protected changeInside(index: number, group: Section): void {
    this.within((slots, at) => replaceGroup(slots, at, group), index);
  }

  protected removeInside(index: number): void {
    this.within(remove, index);
  }

  protected repeatInside(index: number): void {
    this.within(duplicate, index);
  }

  private within(edit: (slots: Slots, at: Spot) => Slots, index: number): void {
    const slot = 'inside';
    const slots = { [slot]: this.group().sections ?? [] };
    const sections = edit(slots, { slot, path: [index] })[slot];
    this.change({ sections: sections.length ? sections : undefined });
  }

  private placeInside(index: number): Spot {
    const { slot, path } = this.at();
    return { slot, path: [...path, index] };
  }

  private labelOf(placement: WidgetPlacement): string {
    return placement.label ?? this.find(placement)?.label ?? labelOf(placement);
  }

  private find({ widget }: WidgetPlacement) {
    return this.parts()
      .widgets()
      .find(({ name }) => name === widget);
  }
}
