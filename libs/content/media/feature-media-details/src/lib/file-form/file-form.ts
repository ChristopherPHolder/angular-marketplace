import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { UnsavedWork } from '@marketplace/core/editor/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { TagInput } from '@marketplace/design-system/tag-input';
import { Textarea } from '@marketplace/design-system/textarea';
import {
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';

/** What people can say about a file. */
@Component({
  selector: 'content-file-form',
  imports: [Button, FormField, Input, TagInput, Textarea, TextPipe],
  template: `
    <form (submit)="save($event)">
      <ds-form-field
        [label]="'Description' | text"
        [help]="
          'What is there to see? For people who can’t see it, and for search engines.'
            | text
        "
        [error]="
          needsWords()
            ? ('Without it, some people get nothing.' | text)
            : undefined
        "
      >
        <textarea
          dsTextarea
          rows="3"
          maxlength="300"
          [readonly]="readonly()"
          [(value)]="alt"
        ></textarea>
      </ds-form-field>
      <ds-form-field [label]="'File name' | text">
        <input
          dsInput
          maxlength="120"
          [readonly]="readonly()"
          [(value)]="name"
        />
      </ds-form-field>
      <ds-form-field [label]="'Folder' | text">
        <input
          dsInput
          list="content-file-form-folders"
          maxlength="60"
          [readonly]="readonly()"
          [(value)]="folder"
        />
      </ds-form-field>
      <datalist id="content-file-form-folders">
        @for (one of folders(); track one) {
          <option [value]="one"></option>
        }
      </datalist>
      <ds-form-field [label]="'Made by' | text" [note]="'optional' | text">
        <input
          dsInput
          maxlength="120"
          [readonly]="readonly()"
          [(value)]="credit"
        />
      </ds-form-field>
      <ds-form-field [label]="'Tags' | text">
        <ds-tag-input
          [label]="'Tags' | text"
          [removeLabel]="'Remove' | text"
          [placeholder]="'Type a word and press Enter' | text"
          [maxLength]="40"
          [readonly]="readonly()"
          [(value)]="tags"
        />
      </ds-form-field>
      @if (!readonly()) {
        <button
          type="submit"
          dsButton
          [disabled]="!changes() || !name().trim() || !folder().trim()"
          [loading]="busy()"
        >
          {{ 'Save' | text }}
        </button>
      }
    </form>
  `,
  styles: `
    form {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
    }

    ds-form-field {
      inline-size: 100%;
    }
  `,
})
export class FileForm {
  readonly file = input.required<MediaAsset>();
  readonly folders = input<readonly string[]>([]);
  readonly readonly = input(false);
  readonly busy = input(false);
  readonly saved = output<Partial<MediaAssetDraft>>();

  protected readonly alt = linkedSignal(() => this.file().alt ?? '');
  protected readonly name = linkedSignal(() => this.file().name);
  protected readonly folder = linkedSignal(() => this.file().folder);
  protected readonly credit = linkedSignal(() => this.file().credit ?? '');
  protected readonly tags = linkedSignal(() => this.file().tags);

  protected readonly needsWords = computed(
    () => this.file().kind === 'image' && !this.alt().trim(),
  );
  /** Only what is another now, or nothing at all. */
  protected readonly changes = computed(() => {
    const { alt = '', name, folder, credit = '', tags, picture } = this.file();
    const now = {
      ...(this.alt() !== alt && {
        alt: this.alt().trim(),
        ...(picture && { picture: { ...picture, alt: this.alt().trim() } }),
      }),
      ...(this.name() !== name && { name: this.name().trim() }),
      ...(this.folder() !== folder && { folder: this.folder().trim() }),
      ...(this.credit() !== credit && { credit: this.credit().trim() }),
      ...(this.tags().join('\n') !== tags.join('\n') && { tags: this.tags() }),
    };
    return Object.keys(now).length ? now : undefined;
  });

  constructor() {
    inject(UnsavedWork).watch(() => Boolean(this.changes()));
  }

  protected save(event: Event): void {
    event.preventDefault();
    const changes = this.changes();
    if (changes) this.saved.emit(changes);
  }
}
