import { computed, signal } from '@angular/core';
import { EditHistory } from '@marketplace/core/editor/util';
import { EMPTY_EDITOR, EditorValues, changesBetween } from './editor-values';

/**
 * The listing somebody works on: what it says now, what it said when it was
 * saved, and every step back.
 */
export class ListingDesk {
  private readonly history = new EditHistory<EditorValues>();
  private readonly now = signal<EditorValues>(EMPTY_EDITOR);
  private readonly saved = signal<EditorValues>(EMPTY_EDITOR);
  private readonly steps = signal(this.history.steps);

  readonly values = this.now.asReadonly();
  readonly changes = computed(() => changesBetween(this.saved(), this.now()));
  readonly isChanged = computed(() => this.changes().length > 0);
  readonly canUndo = computed(() => this.steps().undo > 0);
  readonly canRedo = computed(() => this.steps().redo > 0);

  /** Starts with something that is kept already. */
  open(values: EditorValues): void {
    this.saved.set(values);
    this.now.set(values);
  }

  /**
   * The history stays: somebody may still want to go back.
   *
   * @param values what was sent, as somebody may have gone on writing
   */
  markSaved(values = this.now()): void {
    this.saved.set(values);
  }

  readonly before = this.saved.asReadonly();

  /** @param isTyping joins quick letters into one step back */
  change(changes: Partial<EditorValues>, isTyping = false): void {
    this.history.remember(this.now(), isTyping ? Date.now() : undefined);
    this.now.update((values) => ({ ...values, ...changes }));
    this.steps.set(this.history.steps);
  }

  undo(): void {
    this.travel(this.history.undo(this.now()));
  }

  redo(): void {
    this.travel(this.history.redo(this.now()));
  }

  private travel(values: EditorValues | undefined): void {
    if (values) this.now.set(values);
    this.steps.set(this.history.steps);
  }
}
