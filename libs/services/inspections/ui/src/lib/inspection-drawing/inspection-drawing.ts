import { Component, computed, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  Finding,
  Outline,
  sortFindings,
} from '@marketplace/services/inspections/util';

/** What was found, where it is: a drawing of the thing with a number for each. */
@Component({
  selector: 'services-inspection-drawing',
  imports: [TextPipe],
  templateUrl: './inspection-drawing.html',
  styleUrl: './inspection-drawing.scss',
})
export class InspectionDrawing {
  readonly outline = input.required<Outline>();
  readonly findings = input.required<readonly Finding[]>();
  /** The id of the finding somebody looks at. */
  readonly selected = model('');

  /** Numbered like the list next to it. */
  protected readonly pins = computed(() =>
    sortFindings(this.findings()).map((finding, index) => ({
      ...finding,
      number: index + 1,
    })),
  );

  protected select(id: string): void {
    this.selected.set(this.selected() === id ? '' : id);
  }
}
