import { Component, computed, input, model } from '@angular/core';
import { NamedChoice } from '@marketplace/core/layout/ui';
import { Viewer } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Select } from '@marketplace/design-system/select';

const PEOPLE = [
  { value: 'you', label: 'You' },
  { value: 'visitor', label: 'A visitor' },
  { value: 'person', label: 'Signed in' },
  { value: 'company', label: 'A company' },
] as const;

/** Who a preview is drawn for: a visitor, a company, one of the regulars, next Friday. */
@Component({
  selector: 'studio-viewer-choice',
  imports: [
    FormField,
    Input,
    SegmentedControl,
    SegmentedOption,
    Select,
    TextPipe,
  ],
  template: `<ds-segmented-control
      size="small"
      [label]="'See it as' | text"
      [value]="viewer().who ?? 'you'"
      (valueChange)="choose($event)"
    >
      @for (one of people; track one.value) {
        <ds-segmented-option [value]="one.value">{{
          one.label | text
        }}</ds-segmented-option>
      }
    </ds-segmented-control>
    <details>
      <summary>{{ 'Another group or another day' | text }}</summary>
      <div>
        @if (audiences().length && viewer().who !== 'visitor') {
          <ds-form-field [label]="'Belongs to' | text">
            <select
              dsSelect
              [value]="audience()"
              (valueChange)="change({ audiences: $event ? [$event] : [] })"
            >
              <option value="">{{ 'No group' | text }}</option>
              @for (one of audiences(); track one.name) {
                <option [value]="one.name">{{ one.label | text }}</option>
              }
            </select>
          </ds-form-field>
        }
        <ds-form-field [label]="'On this day' | text">
          <input
            #day
            dsInput
            type="date"
            [value]="viewer().at?.slice(0, 10) ?? ''"
            (change)="comeOn(day.value())"
          />
        </ds-form-field>
      </div>
    </details>`,
  styleUrl: './viewer-choice.scss',
})
export class ViewerChoice {
  readonly viewer = model<Viewer>({});
  /** The groups of people this market has. */
  readonly audiences = input<readonly NamedChoice[]>([]);

  protected readonly people = PEOPLE;
  protected readonly audience = computed(
    () => this.viewer().audiences?.[0] ?? '',
  );

  protected choose(value: string): void {
    const who = PEOPLE.find((one) => one.value === value)?.value;
    // A visitor belongs to no group the server could know.
    this.change({
      who: who === 'you' ? undefined : who,
      ...(who === 'visitor' && { audiences: undefined }),
    });
  }

  protected comeOn(day: string): void {
    this.change({ at: day ? `${day}T12:00:00.000Z` : undefined });
  }

  protected change(changes: Partial<Viewer>): void {
    this.viewer.set({ ...this.viewer(), ...changes });
  }
}
