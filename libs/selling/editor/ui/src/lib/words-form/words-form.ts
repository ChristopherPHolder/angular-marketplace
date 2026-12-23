import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Textarea } from '@marketplace/design-system/textarea';
import { EditorValues } from '@marketplace/selling/editor/util';

const LONGEST_TITLE = 80;

/** Its name and its story, in the words of whoever sells it. */
@Component({
  selector: 'selling-words-form',
  imports: [FormField, Input, TextPipe, Textarea],
  template: `<ds-form-field
      [label]="'Name' | text"
      [help]="
        'What somebody would type to find it: brand, model, size, colour.'
          | text
      "
      [note]="'{count} letters left' | text: { count: lettersLeft() }"
    >
      <input
        dsInput
        autocomplete="off"
        [attr.maxlength]="longest"
        [value]="values().title"
        (valueChange)="changed.emit({ title: $event })"
      />
    </ds-form-field>
    <ds-form-field
      [label]="'Description' | text"
      [help]="
        'How old is it, what was it used for, what isn’t perfect? Honest words save you returns.'
          | text
      "
    >
      <textarea
        dsTextarea
        rows="8"
        [value]="values().description"
        (valueChange)="changed.emit({ description: $event })"
      ></textarea>
    </ds-form-field>
    <ds-form-field
      [label]="'Address of a video' | text"
      [help]="'A film shows what photos can’t: how it sounds and moves.' | text"
    >
      <input
        dsInput
        type="url"
        inputmode="url"
        [value]="values().videoAddress"
        (valueChange)="changed.emit({ videoAddress: $event })"
      />
    </ds-form-field>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 5);
      max-inline-size: 44rem;
    }
  `,
})
export class WordsForm {
  readonly values =
    input.required<
      Pick<EditorValues, 'title' | 'description' | 'videoAddress'>
    >();
  readonly changed = output<Partial<EditorValues>>();

  protected readonly longest = LONGEST_TITLE;
  protected readonly lettersLeft = computed(() =>
    Math.max(0, LONGEST_TITLE - this.values().title.length),
  );
}
