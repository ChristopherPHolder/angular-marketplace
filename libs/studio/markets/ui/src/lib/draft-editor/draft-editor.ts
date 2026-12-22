import { NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, contentChild, input } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { SaveBar } from '../save-bar/save-bar';

/** What `editSections()` gives. */
export interface Editing {
  isLoaded(): boolean;
  error(): unknown;
  canManage(): boolean;
  isUnsaved(): boolean;
  isWaiting(): boolean;
  isBusy(): boolean;
  problem(): string | undefined;
  save(): unknown;
  undo(): void;
  reload(): void;
}

/**
 * Around the fields that change a part of the draft: waits for it, locks them
 * for people who may only look, and saves.
 *
 * ```html
 * <studio-draft-editor [editing]="editing">
 *   <ng-template>…</ng-template>
 * </studio-draft-editor>
 * ```
 */
@Component({
  selector: 'studio-draft-editor',
  imports: [Alert, ErrorMessage, NgTemplateOutlet, SaveBar, Skeleton, TextPipe],
  templateUrl: './draft-editor.html',
  styleUrl: './draft-editor.scss',
})
export class DraftEditor {
  readonly editing = input.required<Editing>();
  /** Something else the fields need, such as what there is to choose from. */
  readonly ready = input(true);

  protected readonly fields = contentChild.required(TemplateRef);
}
