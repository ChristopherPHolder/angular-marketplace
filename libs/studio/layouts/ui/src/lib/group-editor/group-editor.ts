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
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import { LayoutSettings } from '@marketplace/core/layout/ui';
import { labelOf, toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { DragHandle, DropPlace } from '@marketplace/design-system/drag-drop';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Select } from '@marketplace/design-system/select';
import { ArrangementParts } from '../arrangement-parts';
import { Spot } from '../spots';

/** Widgets that stand together, how they are arranged, and in which order. */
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
  readonly added = output<void>();
  /** The place of the widget somebody wants to change. */
  readonly opened = output<number>();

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
      number: this.at().section + 1,
      place: this.texts.text(toWords(this.at().slot)),
    }),
  );
  protected readonly rows = computed(() =>
    this.group().widgets.map((placement, index) => ({
      placement,
      name: this.texts.text(this.labelOf(placement)),
      at: { ...this.at(), index },
      isHidden: this.find(placement)?.isOff,
    })),
  );
  protected readonly end = computed(
    (): Spot => ({ ...this.at(), index: this.group().widgets.length }),
  );

  /** Options belong to an arrangement, so another one starts without. */
  protected arrange(arrange: string): void {
    this.changed.emit({ ...this.group(), arrange, options: undefined });
  }

  protected change(changes: Partial<Section>): void {
    this.changed.emit({ ...this.group(), ...changes });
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
