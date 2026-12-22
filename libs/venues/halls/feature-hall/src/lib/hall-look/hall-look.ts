import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  HallLegend,
  HallPlanView,
  LegendEntry,
  SeatViewPicture,
} from '@marketplace/design-system/hall-plan';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { HallPlan, placesOf, sightOf } from '@marketplace/toolkit/hall-plan';
import {
  HallNumbers,
  HallTexts,
  MARK_NAMES,
} from '@marketplace/venues/halls/ui';
import { numbersOf } from '@marketplace/venues/halls/util';

/** So far to the side, half of the stage is hidden behind its own frame. */
const FAR_TO_THE_SIDE = 60;

/** The hall from above, and what somebody sees from the seat that is chosen. */
@Component({
  selector: 'venues-hall-look',
  imports: [
    HallLegend,
    HallNumbers,
    HallPlanView,
    NumberPipe,
    SeatViewPicture,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './hall-look.html',
  styleUrl: './hall-look.scss',
})
export class HallLook {
  readonly plan = input.required<HallPlan>();

  protected readonly hallTexts = inject(HallTexts);
  private readonly texts = inject(Texts);

  protected readonly floor = linkedSignal(() => this.plan().floors?.[0]);
  protected readonly chosen = linkedSignal<HallPlan, readonly string[]>({
    source: this.plan,
    computation: () => [],
  });
  protected readonly textOf = (id: string) =>
    this.hallTexts.nameOf(this.plan(), id);

  protected readonly seat = computed(() => {
    const [id] = this.chosen();
    const place = placesOf(this.plan()).find((one) => one.id === id);
    if (!place) return undefined;
    const sight = sightOf(this.plan(), place);
    return {
      id,
      name: this.textOf(id),
      mark: place.mark && MARK_NAMES[place.mark],
      distance: sight?.distance,
      isAside: (sight?.angle ?? 0) > FAR_TO_THE_SIDE,
    };
  });
  /** Only what this hall has. */
  protected readonly legend = computed((): readonly LegendEntry[] => {
    const { marks } = numbersOf(this.plan());
    return (['wheelchair', 'limited-view', 'blocked'] as const)
      .filter((shape) => marks[shape])
      .map((shape) => ({
        shape,
        text: this.texts.text(MARK_NAMES[shape]),
        detail: this.texts.number(marks[shape]),
      }));
  });
}
