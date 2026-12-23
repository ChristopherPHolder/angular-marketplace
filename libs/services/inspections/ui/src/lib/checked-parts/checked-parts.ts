import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { CheckedPart } from '@marketplace/services/inspections/util';

const GRADES = ['Broken', 'Poor', 'Fair', 'Good', 'As good as new'] as const;

/** Every part that was looked at, and in which shape it is. */
@Component({
  selector: 'services-checked-parts',
  imports: [TextPipe],
  template: `
    <dl>
      @for (part of parts(); track part.label) {
        <div [class.weak]="part.grade < 3">
          <dt>{{ part.label | text }}</dt>
          <dd>
            <span class="grade" aria-hidden="true">
              @for (grade of grades; track grade) {
                <i [class.filled]="$index < part.grade"></i>
              }
            </span>
            {{ grades[part.grade - 1] | text }}
          </dd>
        </div>
      }
    </dl>
  `,
  styleUrl: './checked-parts.scss',
})
export class CheckedParts {
  readonly parts = input.required<readonly CheckedPart[]>();

  protected readonly grades = GRADES;
}
