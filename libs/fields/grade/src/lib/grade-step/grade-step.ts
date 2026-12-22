import { Component, computed, input } from '@angular/core';

/** One step of a scale, as on energy labels: green for the best, red for the worst. */
@Component({
  selector: 'field-grade-step',
  template: '{{ grade() }}',
  styles: `
    :host {
      display: inline-block;
      box-sizing: border-box;
      min-inline-size: 2.5em;
      padding: 0.1em 0.9em 0.1em 0.5em;
      /* From green over yellow to red, in the colors of the market. */
      background: color-mix(
        in oklab,
        var(--from) calc(100% - var(--share)),
        var(--to) var(--share)
      );
      clip-path: polygon(
        0 0,
        calc(100% - 0.6em) 0,
        100% 50%,
        calc(100% - 0.6em) 100%,
        0 100%
      );
      color: var(--color-text);
      font-weight: 700;
      --from: color-mix(
        in oklab,
        var(--color-success) 45%,
        var(--color-background)
      );
      --to: color-mix(
        in oklab,
        var(--color-warning) 45%,
        var(--color-background)
      );
    }

    :host(.low) {
      --from: color-mix(
        in oklab,
        var(--color-warning) 45%,
        var(--color-background)
      );
      --to: color-mix(
        in oklab,
        var(--color-danger) 45%,
        var(--color-background)
      );
    }
  `,
  host: { '[class.low]': 'depth() > 0.5', '[style.--share]': 'share()' },
})
export class GradeStep {
  readonly grade = input.required<string>();
  /** All grades from best to worst. */
  readonly scale = input.required<readonly string[]>();

  /** From 0 for the best to 1 for the worst. */
  protected readonly depth = computed(() => {
    const place = this.scale().indexOf(this.grade());
    return Math.max(0, place) / Math.max(1, this.scale().length - 1);
  });
  /** How far it is through its half of the colors. */
  protected readonly share = computed(() => {
    const depth = this.depth();
    return `${Math.round((depth > 0.5 ? depth - 0.5 : depth) * 200)}%`;
  });
}
