import { Component, computed, inject, input, output } from '@angular/core';
import { Section, WidgetPlacement } from '@marketplace/core/configuration/util';
import { LayoutSettings } from '@marketplace/core/layout/ui';
import { labelOf, toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { DragList } from '@marketplace/design-system/drag-list';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { WidgetLibraryStore } from '@marketplace/studio/widget-library/data-access';

/** Widgets that stand together, how they are arranged, and in which order. */
@Component({
  selector: 'studio-section-editor',
  imports: [
    Badge,
    Button,
    DragList,
    FormField,
    LayoutSettings,
    Select,
    TextPipe,
  ],
  templateUrl: './section-editor.html',
  styleUrl: './section-editor.scss',
})
export class SectionEditor {
  private readonly library = inject(WidgetLibraryStore);
  private readonly texts = inject(Texts);
  protected readonly store = inject(LayoutsStore);

  readonly section = input.required<Section>();
  readonly locked = input(false);

  readonly changed = output<Section>();
  readonly removed = output<void>();
  /** To choose one more. */
  readonly added = output<void>();
  /** The place of the widget somebody wants to change. */
  readonly opened = output<number>();

  protected readonly options = this.store.options(() => ({
    kind: 'arrangement',
    name: this.section().arrange,
  }));
  protected readonly toWords = toWords;
  protected readonly isKnown = computed(() =>
    this.store
      .arrangements()
      .some(({ name }) => name === this.section().arrange),
  );

  protected readonly nameOf = (placement: WidgetPlacement) =>
    placement.label ??
    this.library.find(placement.widget)?.label ??
    labelOf(placement);
  protected readonly nameHandle = (placement: WidgetPlacement) =>
    this.texts.text('Move {widget}', {
      widget: this.nameOf(placement),
    });
  protected readonly namePlace = (
    placement: WidgetPlacement,
    place: number,
    total: number,
  ) =>
    this.texts.text('{widget}, {place} of {total}', {
      widget: this.nameOf(placement),
      place,
      total,
    });

  protected isHidden({ widget }: WidgetPlacement): boolean {
    const block = this.library.find(widget);
    return block ? !this.library.isOn(block) : false;
  }

  /** Options belong to an arrangement, so another one starts without. */
  protected arrange(arrange: string): void {
    this.changed.emit({ arrange, widgets: this.section().widgets });
  }

  protected change(changes: Partial<Section>): void {
    this.changed.emit({ ...this.section(), ...changes });
  }
}
