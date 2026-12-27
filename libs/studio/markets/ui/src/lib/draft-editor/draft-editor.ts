import { NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, contentChild, input } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { SaveBar } from '../save-bar/save-bar';
import { SetUpGuide, SetUpPlace } from '../set-up-guide/set-up-guide';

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
  canStepBack(): boolean;
  canStepForward(): boolean;
  stepBack(): void;
  stepForward(): void;
  /** Everything that isn't saved. */
  discard(): void;
  reload(): void;
  /** Where the page is on the way to a market that can open, while it is on it. */
  setUp?(): SetUpPlace | undefined;
}

/**
 * Around the fields that change a part of the draft: waits for it, locks them
 * for people who may only look, and saves. While a market is set up, it also
 * says which step this is and where the next one is.
 *
 * ```html
 * <studio-draft-editor [editing]="editing">
 *   <ng-template>…</ng-template>
 * </studio-draft-editor>
 * ```
 */
@Component({
  selector: 'studio-draft-editor',
  imports: [
    Alert,
    ErrorMessage,
    NgTemplateOutlet,
    SaveBar,
    SetUpGuide,
    Skeleton,
    TextPipe,
  ],
  templateUrl: './draft-editor.html',
  styleUrl: './draft-editor.scss',
  host: {
    '(document:keydown.control.z)': 'step($event)',
    '(document:keydown.meta.z)': 'step($event)',
    '(document:keydown.control.shift.z)': 'step($event)',
    '(document:keydown.meta.shift.z)': 'step($event)',
  },
})
export class DraftEditor {
  readonly editing = input.required<Editing>();
  /** Something else the fields need, such as what there is to choose from. */
  readonly ready = input(true);

  protected readonly fields = contentChild.required(TemplateRef);

  /** A field with text in it takes back what was typed there. */
  protected step(event: Event): void {
    const editing = this.editing();
    const { target } = event;
    if (!editing.canManage() || editing.isBusy() || isWriting(target)) return;
    event.preventDefault();
    if ((event as KeyboardEvent).shiftKey) editing.stepForward();
    else editing.stepBack();
  }
}

const isWriting = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  target.matches(
    'textarea, [contenteditable], input:not([type=checkbox], [type=radio], [type=range], [type=color])',
  );
