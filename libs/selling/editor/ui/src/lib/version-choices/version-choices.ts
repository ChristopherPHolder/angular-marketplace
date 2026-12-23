import { Component, computed, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { TagInput } from '@marketplace/design-system/tag-input';
import { VersionChoice } from '@marketplace/selling/editor/util';

const MOST = 3;
const SUGGESTED = ['Size', 'Colour', 'Version'];

/** What buyers choose between: the size, the colour, and what there is of each. */
@Component({
  selector: 'selling-version-choices',
  imports: [Button, FormField, Input, TagInput, TextPipe],
  template: `@for (choice of choices(); track $index) {
      <fieldset>
        <legend>{{ choice.name || ('New choice' | text) }}</legend>
        <ds-form-field [label]="'People choose the' | text">
          <input
            dsInput
            autocomplete="off"
            [value]="choice.name"
            (change)="rename($index, $event)"
          />
        </ds-form-field>
        <ds-form-field
          [label]="'What there is' | text"
          [help]="'Press Enter after each one, such as S, M and L.' | text"
        >
          <ds-tag-input
            [label]="'What there is' | text"
            [removeLabel]="'Remove' | text"
            [value]="choice.values"
            (valueChange)="setValues($index, $event)"
          />
        </ds-form-field>
        <button
          dsButton
          variant="ghost"
          size="small"
          type="button"
          (click)="remove($index)"
        >
          {{ 'Remove this choice' | text }}
        </button>
      </fieldset>
    }
    @if (suggestions().length) {
      <div class="add">
        <span>{{ 'It comes in more than one' | text }}</span>
        @for (name of suggestions(); track name) {
          <button
            dsButton
            variant="secondary"
            size="small"
            type="button"
            (click)="add(name)"
          >
            {{ name }}
          </button>
        }
      </div>
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
    fieldset {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
    legend {
      padding-inline: calc(var(--space) * 1);
      font-weight: 600;
    }
    fieldset button {
      justify-self: start;
    }
    .add {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class VersionChoices {
  private readonly texts = inject(Texts);

  readonly choices = input.required<readonly VersionChoice[]>();
  readonly changed = output<readonly VersionChoice[]>();

  /** In the language of the seller: buyers read these words. */
  protected readonly suggestions = computed(() => {
    const names = this.choices().map(({ name }) => name);
    if (names.length >= MOST) return [];
    return SUGGESTED.map((name) => this.texts.text(name)).filter(
      (name) => !names.includes(name),
    );
  });

  protected add(name: string): void {
    this.changed.emit([...this.choices(), { name, values: [] }]);
  }

  protected remove(index: number): void {
    this.changed.emit(this.choices().filter((_, at) => at !== index));
  }

  protected rename(index: number, event: Event): void {
    const name = (event.target as HTMLInputElement).value.trim();
    if (name) this.put(index, { name });
  }

  protected setValues(index: number, values: readonly string[]): void {
    this.put(index, { values });
  }

  private put(index: number, changes: Partial<VersionChoice>): void {
    const choices = this.choices();
    this.changed.emit(choices.with(index, { ...choices[index], ...changes }));
  }
}
