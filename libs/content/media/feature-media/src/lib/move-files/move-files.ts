import { Component, computed, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';

/** What to do with everything that is ticked. */
@Component({
  selector: 'content-move-files',
  imports: [Button, FormField, Input, TextPipe],
  template: `
    <strong role="status">{{
      '{count} chosen' | text: { count: files().length }
    }}</strong>
    <ds-form-field [label]="'Move to' | text">
      <input
        dsInput
        list="content-move-files-folders"
        maxlength="60"
        [(value)]="folder"
      />
    </ds-form-field>
    <datalist id="content-move-files-folders">
      @for (name of folders(); track name) {
        <option [value]="name"></option>
      }
    </datalist>
    <button
      type="button"
      dsButton
      [disabled]="busy() || !folder().trim()"
      (click)="changed.emit({ folder: folder().trim() })"
    >
      {{ 'Move' | text }}
    </button>
    @if (archivable().length) {
      <button
        type="button"
        dsButton
        variant="secondary"
        [disabled]="busy()"
        (click)="archived.emit(archivable())"
      >
        {{ 'Put away' | text }} ({{ archivable().length }})
      </button>
    }
    <button type="button" dsButton variant="ghost" (click)="cleared.emit()">
      {{ 'Choose none' | text }}
    </button>
  `,
  styleUrl: './move-files.scss',
})
export class MoveFiles {
  readonly files = input.required<readonly MediaAsset[]>();
  readonly folders = input.required<readonly string[]>();
  readonly busy = input(false);
  /** For all of them. */
  readonly changed = output<Partial<MediaAssetDraft>>();
  /** Only those that can be. */
  readonly archived = output<readonly MediaAsset[]>();
  readonly cleared = output<void>();

  protected readonly folder = signal('');
  protected readonly archivable = computed(() =>
    this.files().filter(({ status }) => status === 'ready'),
  );
}
