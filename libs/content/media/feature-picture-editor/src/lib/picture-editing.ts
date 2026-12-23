import { Service, computed, signal } from '@angular/core';
import { EditHistory } from '@marketplace/core/editor/util';
import { Picture, focusOf } from '@marketplace/core/media/util';
import {
  Part,
  PictureEdit,
  PictureMark,
  UNTOUCHED,
  hasNewPixels,
  turnedSize,
} from '@marketplace/content/media/util';

export type Tool = 'crop' | 'look' | 'mark' | 'focus' | 'save';

/** What somebody does to one picture. Belongs to the page of the editor. */
@Service({ autoProvided: false })
export class PictureEditing {
  private history = new EditHistory<PictureEdit>();
  private readonly start = signal<PictureEdit>(UNTOUCHED);
  private readonly current = signal<PictureEdit>(UNTOUCHED);
  private readonly steps = signal({ undo: 0, redo: 0 });

  readonly picture = signal<Picture | undefined>(undefined);
  readonly edit = this.current.asReadonly();
  readonly tool = signal<Tool>('crop');
  /** Width by height that the frame keeps. Any shape without it. */
  readonly ratio = signal<number | undefined>(undefined);
  readonly chosenMarkId = signal<string | undefined>(undefined);
  readonly chosenMark = computed(() =>
    this.edit().marks.find(({ id }) => id === this.chosenMarkId()),
  );

  readonly canUndo = computed(() => this.steps().undo > 0);
  readonly canRedo = computed(() => this.steps().redo > 0);
  readonly hasNewPixels = computed(() => hasNewPixels(this.edit()));
  readonly isChanged = computed(
    () =>
      this.hasNewPixels() ||
      this.edit().focus?.x !== this.start().focus?.x ||
      this.edit().focus?.y !== this.start().focus?.y,
  );
  /** Of the picture after it was turned. */
  readonly size = computed(() =>
    turnedSize(this.edit(), this.picture() ?? { width: 4, height: 3 }),
  );

  /** From the start, with another picture. */
  open(picture: Picture): void {
    const focus = focusOf(picture);
    const edit = focus ? { ...UNTOUCHED, focus } : UNTOUCHED;
    this.picture.set(picture);
    this.start.set(edit);
    this.current.set(edit);
    this.history = new EditHistory();
    this.steps.set(this.history.steps);
    this.ratio.set(undefined);
    this.chosenMarkId.set(undefined);
  }

  /** `isDragging` for one of many small steps, which are undone together. */
  change(edit: PictureEdit, isDragging = false): void {
    this.history.remember(this.edit(), isDragging ? Date.now() : undefined);
    this.current.set(edit);
    this.steps.set(this.history.steps);
  }

  cut(crop: Part, isDragging = false): void {
    this.change({ ...this.edit(), crop }, isDragging);
  }

  changeMark(
    id: string,
    changes: Partial<PictureMark>,
    isDragging = false,
  ): void {
    const marks = this.edit().marks.map((mark) =>
      mark.id === id ? { ...mark, ...changes } : mark,
    );
    this.change({ ...this.edit(), marks }, isDragging);
  }

  addMark(mark: PictureMark): void {
    this.change({ ...this.edit(), marks: [...this.edit().marks, mark] });
    this.chosenMarkId.set(mark.id);
  }

  removeMark(id: string): void {
    const marks = this.edit().marks.filter((mark) => mark.id !== id);
    this.change({ ...this.edit(), marks });
    this.chosenMarkId.set(undefined);
  }

  undo(): void {
    this.travel(this.history.undo(this.edit()));
  }

  redo(): void {
    this.travel(this.history.redo(this.edit()));
  }

  private travel(edit: PictureEdit | undefined): void {
    if (edit) this.current.set(edit);
    this.steps.set(this.history.steps);
  }
}
