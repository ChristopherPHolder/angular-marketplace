import { Component, computed, inject, input, model } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { HallPlan, placeName } from '@marketplace/toolkit/hall-plan';
import type { BasketLine } from '@marketplace/venues/box-office/util';
import { zoneColor } from '@marketplace/venues/events/util';
import { HallTexts, NumberField } from '@marketplace/venues/halls/ui';

/** What somebody at the desk wants, and what it costs. */
@Component({
  selector: 'venues-desk-basket',
  imports: [MoneyPipe, NumberField, NumberPipe, TextPipe],
  templateUrl: './desk-basket.html',
  styleUrl: './desk-basket.scss',
})
export class DeskBasket {
  readonly plan = input.required<HallPlan>();
  readonly lines = input.required<readonly BasketLine[]>();
  /** Free places in each area to stand in. */
  readonly room = input<ReadonlyMap<string, number>>(new Map());
  readonly standing = model<ReadonlyMap<string, number>>(new Map());
  readonly reduced = model<ReadonlyMap<string, number>>(new Map());

  private readonly texts = inject(HallTexts);
  protected readonly rows = computed(() =>
    this.lines().map((line) => {
      const places = [...new Set(line.places)];
      return {
        ...line,
        color: zoneColor(line.zone),
        seats: places
          .filter((id) => !this.room().has(id))
          .map((id) => this.texts.nameOf(this.plan(), id)),
        areas: places
          .filter((id) => this.room().has(id))
          .map((id) => ({
            id,
            name: placeName(this.plan(), id)?.part ?? id,
            people: line.places.filter((one) => one === id).length,
            most: this.room().get(id) ?? 1,
          })),
      };
    }),
  );

  protected stand(areaId: string, people: number): void {
    this.standing.update((all) => new Map(all).set(areaId, people));
  }

  protected reduce(zoneId: string, count: number): void {
    this.reduced.update((all) => new Map(all).set(zoneId, count));
  }
}
