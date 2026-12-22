import { Service, computed, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { CanvasLabels } from '@marketplace/design-system/canvas';
import {
  HallPlan,
  LandmarkKind,
  SeatMark,
  capacityIn,
  placeName,
} from '@marketplace/toolkit/hall-plan';

export const LANDMARK_NAMES: Readonly<Record<LandmarkKind, string>> = {
  stage: 'Stage',
  screen: 'Screen',
  pitch: 'Pitch',
  entrance: 'Way in',
  exit: 'Way out',
  bar: 'Bar',
  stairs: 'Stairs',
  wall: 'Wall',
};

export const MARK_NAMES: Readonly<Record<SeatMark, string>> = {
  blocked: 'Never sold',
  wheelchair: 'For a wheelchair',
  companion: 'For who comes along',
  'limited-view': 'Limited view',
};

/** What `ds-hall-plan` says, in the words of the market. */
@Service()
export class HallTexts {
  private readonly texts = inject(Texts);

  readonly labels = computed(
    (): CanvasLabels => ({
      zoomIn: this.texts.text('Closer'),
      zoomOut: this.texts.text('Farther away'),
      fit: this.texts.text('Show all of it'),
    }),
  );
  readonly help = computed(() =>
    this.texts.text(
      'The arrow keys go from place to place. Enter takes one, plus and minus zoom.',
    ),
  );
  readonly landmarks = computed(
    () =>
      Object.fromEntries(
        Object.entries(LANDMARK_NAMES).map(([kind, name]) => [
          kind,
          this.texts.text(name),
        ]),
      ) as Record<LandmarkKind, string>,
  );

  /** "Stalls, row 8, seat 14", or how many fit where people stand. */
  nameOf(plan: HallPlan, placeId: string): string {
    const name = placeName(plan, placeId);
    if (!name) return placeId;
    const { part, row, seat } = name;
    if (row !== undefined && seat !== undefined) {
      return this.texts.text('{part}, row {row}, seat {seat}', {
        part,
        row,
        seat,
      });
    }
    if (row !== undefined) {
      return this.texts.text('{part}, row {row}', { part, row });
    }
    if (seat !== undefined) {
      return this.texts.text('{part}, seat {seat}', { part, seat });
    }
    const found = plan.parts.find(({ id }) => id === placeId);
    return found?.kind === 'standing'
      ? this.texts.text('{part}, room for {count}', {
          part,
          count: capacityIn(found),
        })
      : part;
  }
}
