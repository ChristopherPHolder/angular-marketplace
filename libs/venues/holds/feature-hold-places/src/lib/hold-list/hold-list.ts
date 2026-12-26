import { Component, computed, inject, input, output } from '@angular/core';
import { choiceIn } from '@marketplace/core/kinds/util';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import {
  PLACE_HOLD_REASON_OPTIONS,
  PlaceHold,
  VenueEvent,
} from '@marketplace/entities/venue-event/model';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import { holdRows } from '@marketplace/venues/holds/util';

/** Who has places in this event, in the colors of the plan. */
@Component({
  selector: 'venues-hold-list',
  imports: [Button, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  template: `
    <ul>
      @for (row of rows(); track row.hold.id) {
        <li [style.--hold]="colorOf()(row.hold.id)">
          <strong>{{ row.hold.name }}</strong>
          <span>
            {{ row.reason | text }} ·
            {{ '{count} places' | text: { count: (row.places | number) } }}
            @if (row.worth) {
              · {{ { amount: row.worth, currency: currency() } | money }}
            }
          </span>
          @if (row.hold.until; as until) {
            <span [class.soon]="row.state !== 'open'">{{
              (row.state === 'ended' ? 'Ended on {day}' : 'Until {day}')
                | text: { day: (until | date) }
            }}</span>
          }
          @if (row.hold.note) {
            <p>{{ row.hold.note }}</p>
          }
          <div>
            <button
              dsButton
              type="button"
              variant="ghost"
              size="small"
              [attr.aria-label]="row.showLabel"
              (click)="shown.emit(row.hold)"
            >
              {{ 'Choose them' | text }}
            </button>
            @if (canManage()) {
              <button
                dsButton
                type="button"
                variant="ghost"
                size="small"
                [attr.aria-label]="row.changeLabel"
                (click)="changing.emit(row.hold)"
              >
                {{ 'Change' | text }}
              </button>
              <button
                dsButton
                type="button"
                variant="ghost"
                size="small"
                [disabled]="busy()"
                [attr.aria-label]="row.releaseLabel"
                (click)="released.emit(row.hold)"
              >
                {{ 'Release' | text }}
              </button>
            }
          </div>
        </li>
      } @empty {
        <li class="none">
          {{ 'Nothing is held. Everybody can buy every place.' | text }}
        </li>
      }
    </ul>
  `,
  styleUrl: './hold-list.scss',
})
export class HoldList {
  readonly event = input.required<VenueEvent>();
  readonly plan = input.required<HallPlan>();
  readonly colorOf = input.required<(id: string) => string | undefined>();
  readonly currency = input.required<string>();
  readonly canManage = input(false);
  readonly busy = input(false);
  readonly shown = output<PlaceHold>();
  readonly changing = output<PlaceHold>();
  readonly released = output<PlaceHold>();

  private readonly texts = inject(Texts);
  protected readonly rows = computed(() =>
    holdRows([this.event()], () => this.plan(), new Date()).map((row) => {
      const { name } = row.hold;
      return {
        ...row,
        reason: choiceIn(PLACE_HOLD_REASON_OPTIONS, row.hold.reason).label,
        showLabel: this.texts.text('Choose the places of {name}', { name }),
        changeLabel: this.texts.text('Change {name}', { name }),
        releaseLabel: this.texts.text('Release {name}', { name }),
      };
    }),
  );
}
