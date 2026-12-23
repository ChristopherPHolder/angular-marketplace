import { Component, computed, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { HallLegend, LegendEntry } from '@marketplace/design-system/hall-plan';
import { SeatMark, placesOf } from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import {
  HallTexts,
  MARK_NAMES,
  PlaceChooser,
} from '@marketplace/venues/halls/ui';

/** Chooses seats and says what is special about them. */
@Component({
  selector: 'venues-seat-marker',
  imports: [Button, HallLegend, PlaceChooser, TextPipe],
  templateUrl: './seat-marker.html',
  styleUrl: './seat-marker.scss',
})
export class SeatMarker {
  protected readonly draft = inject(PlanDraft);
  private readonly hallTexts = inject(HallTexts);
  private readonly texts = inject(Texts);

  protected readonly chosen = signal<readonly string[]>([]);
  protected readonly marks = Object.entries(MARK_NAMES).map(
    ([mark, label]) => ({ mark: mark as SeatMark, label }),
  );
  protected readonly legend = computed((): readonly LegendEntry[] => [
    {
      text: this.texts.text('For a wheelchair or who comes along'),
      shape: 'wheelchair',
    },
    { text: this.texts.text('Limited view'), shape: 'limited-view' },
    {
      text: this.texts.text('Never sold'),
      shape: 'blocked',
      state: 'taken',
    },
  ]);
  private readonly markOf = computed(
    () =>
      new Map(placesOf(this.draft.plan()).map(({ id, mark }) => [id, mark])),
  );
  protected readonly textOf = computed(() => {
    const plan = this.draft.plan();
    const markOf = this.markOf();
    return (id: string) => {
      const mark = markOf.get(id);
      const name = this.hallTexts.nameOf(plan, id);
      return mark ? `${name} · ${this.texts.text(MARK_NAMES[mark])}` : name;
    };
  });

  protected mark(mark?: SeatMark): void {
    this.draft.mark(this.chosen(), mark);
    this.chosen.set([]);
  }
}
