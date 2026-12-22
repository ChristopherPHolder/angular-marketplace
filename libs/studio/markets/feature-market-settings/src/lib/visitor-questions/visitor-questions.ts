import { Component, computed, input, output } from '@angular/core';
import { ConsentRules, Purpose } from '@marketplace/core/configuration/util';
import { PURPOSE_WORDS } from '@marketplace/core/consent/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';

/** What an app asks for when a market never said. */
const USUAL: readonly Purpose[] = ['measuring', 'suggestions'];
const ALL = Object.entries(PURPOSE_WORDS).map(([purpose, words]) => ({
  purpose: purpose as Purpose,
  ...words,
}));

/** What a market would like to do with a visit, and asks for first. */
@Component({
  selector: 'studio-visitor-questions',
  imports: [Checkbox, FormField, Select, TextPipe],
  template: `<fieldset [disabled]="disabled()">
      <legend>{{ 'What visitors are asked' | text }}</legend>
      <p>
        {{
          'Whoever visits for the first time decides about these. Without any, nobody is asked.'
            | text
        }}
      </p>
      @for (one of all; track one.purpose) {
        <ds-checkbox
          [checked]="purposes().includes(one.purpose)"
          [disabled]="disabled()"
          [hint]="one.help | text"
          (checkedChange)="ask(one.purpose, $event)"
          >{{ one.label | text }}</ds-checkbox
        >
      }
    </fieldset>
    <ds-form-field
      [label]="'Until somebody answers' | text"
      [help]="
        'The law where your visitors live decides this. In Europe it is nothing.'
          | text
      "
    >
      <select
        dsSelect
        [value]="rules()?.before ?? 'nothing'"
        [disabled]="disabled()"
        (valueChange)="wait($event)"
      >
        <option value="nothing">{{ 'Do nothing of it' | text }}</option>
        <option value="everything">{{ 'Do all of it' | text }}</option>
      </select>
    </ds-form-field>`,
  styleUrl: './visitor-questions.scss',
})
export class VisitorQuestions {
  readonly rules = input<ConsentRules>();
  readonly disabled = input(false);
  /** Everybody is asked again after a change, because they answered something else. */
  readonly changed = output<ConsentRules>();

  protected readonly all = ALL;
  protected readonly purposes = computed(() => this.rules()?.purposes ?? USUAL);

  protected ask(purpose: Purpose, isAsked: boolean): void {
    const others = this.purposes().filter((one) => one !== purpose);
    this.change({ purposes: isAsked ? [...others, purpose] : others });
  }

  protected wait(before: string): void {
    this.change({ before: before === 'everything' ? before : 'nothing' });
  }

  private change(changes: ConsentRules): void {
    const { version = 1, ...rules } = this.rules() ?? {};
    this.changed.emit({
      purposes: this.purposes(),
      ...rules,
      ...changes,
      version: version + 1,
    });
  }
}
