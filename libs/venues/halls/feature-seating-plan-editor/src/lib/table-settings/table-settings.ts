import { Component, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { TablePart } from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { NumberField } from '@marketplace/venues/halls/ui';

/** A table, and how many sit around it. It grows with them. */
@Component({
  selector: 'venues-table-settings',
  imports: [NumberField, SegmentedControl, SegmentedOption, TextPipe],
  template: `
    <ds-segmented-control
      class="wide"
      size="small"
      [label]="'Shape' | text"
      [value]="part().shape"
      (valueChange)="shape($event)"
    >
      <ds-segmented-option value="round">{{
        'Round' | text
      }}</ds-segmented-option>
      <ds-segmented-option value="long">{{
        'Long' | text
      }}</ds-segmented-option>
    </ds-segmented-control>
    <venues-number-field
      label="Seats"
      [min]="1"
      [max]="40"
      [value]="part().seats"
      (valueChange)="seat($event)"
    />
  `,
  styleUrl: '../settings.scss',
})
export class TableSettings {
  readonly part = input.required<TablePart>();

  private readonly draft = inject(PlanDraft);

  protected shape(asked: string | null): void {
    const shape = asked === 'long' ? 'long' : 'round';
    this.draft.change<TablePart>(this.part().id, { shape });
  }

  protected seat(seats: number): void {
    const { id, marks } = this.part();
    this.draft.change<TablePart>(
      id,
      { seats, marks: marks?.filter(({ seat }) => seat <= seats) },
      Date.now(),
    );
  }
}
