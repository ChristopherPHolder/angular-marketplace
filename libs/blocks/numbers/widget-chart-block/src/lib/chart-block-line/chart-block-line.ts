import { Component, computed, input } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Stat, StatGroup } from '@marketplace/design-system/stat';

/** A line to see where it goes, and its ends in words. */
@Component({
  selector: 'blocks-chart-block-line',
  imports: [LineChart, NumberPipe, Stat, StatGroup, TextPipe],
  template: `<core-line-chart
      [label]="'Orders' | text"
      [categories]="labels()"
      [series]="series()"
      [format]="{ maximumFractionDigits: 1 }"
    />
    <ds-stat-group>
      @for (figure of figures(); track figure.name) {
        <ds-stat
          [label]="figure.name | text"
          [value]="figure.value | number: { maximumFractionDigits: 1 }"
          [changeNote]="figure.label"
        />
      }
    </ds-stat-group>`,
  styles: `
    ds-stat-group {
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class ChartBlockLine {
  readonly points = input.required<readonly ChartSlice[]>();

  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Orders', values: this.points().map(({ value }) => value) },
  ]);
  protected readonly figures = computed(() => {
    const points = this.points().toSorted(
      (one, other) => one.value - other.value,
    );
    const [lowest] = points;
    const highest = points.at(-1);
    return lowest && highest && lowest.value !== highest.value
      ? [
          { name: 'Lowest', ...lowest },
          { name: 'Highest', ...highest },
        ]
      : [];
  });
}
