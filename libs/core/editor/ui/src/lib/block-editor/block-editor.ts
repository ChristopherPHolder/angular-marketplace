import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import {
  BlockKind,
  ContentBlock,
  EditHistory,
  WRITING_KINDS,
  duplicateBlock,
  insertBlock,
  isEmptyBlock,
  kindsLike,
  moveBlock,
  sortBlocks,
  toPlainText,
  turnInto,
  wordsOfBlock,
} from '@marketplace/core/editor/util';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { Texts } from '@marketplace/core/localization/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { DragList } from '@marketplace/design-system/drag-list';
import { Icon } from '@marketplace/design-system/icon';
import { shorten } from '@marketplace/toolkit/text';
import { BlockFields } from './block-fields';
import { infoOf } from './block-kinds';
import { BlockMenu } from './block-menu';
import { BlockTools } from './block-tools';

/** Something that has to be chosen elsewhere, and what to do with it then. */
export type Wanted<T> = (chosen: T) => void;

/**
 * Writes content out of blocks. "/" in an empty text opens the menu, Alt with
 * an arrow key moves a block, and everything can be undone.
 *
 * It knows no pictures and no widgets: `pictureWanted` and `widgetWanted` ask
 * whoever uses it to let people choose one.
 */
@Component({
  selector: 'core-block-editor',
  imports: [BlockFields, BlockMenu, BlockTools, DragList, Icon, TextPipe],
  templateUrl: './block-editor.html',
  styleUrl: './block-editor.scss',
  host: { '(keydown)': 'press($event)' },
})
export class BlockEditor {
  private readonly texts = inject(Texts);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly history = new EditHistory<readonly ContentBlock[]>();

  readonly value = model.required<readonly ContentBlock[]>();
  /** What the content is, such as "Text of the article". */
  readonly label = input.required<string>();
  /** What may be put in. Everything, when left out. */
  readonly kinds = input<readonly BlockKind[]>(WRITING_KINDS);
  readonly disabled = input(false);
  /** Ids that others in the same content have, when this is only a part of it. */
  readonly taken = input<readonly string[]>([]);
  /** The block somebody works on, such as to show what is wrong with it. */
  readonly current = model<string>();

  readonly pictureWanted = output<Wanted<Picture>>();
  readonly widgetWanted = output<Wanted<WidgetPlacement>>();

  protected readonly ids = computed(() => this.value().map(({ id }) => id));
  protected readonly byId = computed(
    () => new Map(this.value().map((block) => [block.id, block])),
  );
  /** Below which block the menu is open. Empty for the top. */
  protected readonly menuAfter = signal<string | undefined>(undefined);
  private readonly steps = signal(this.history.steps);
  protected readonly canUndo = computed(() => this.steps().undo > 0);
  protected readonly canRedo = computed(() => this.steps().redo > 0);

  protected readonly handleLabel = (id: string) =>
    this.texts.text('Move {what}', { what: this.nameOf(id) });
  protected readonly placeText = (id: string, place: number, total: number) =>
    this.texts.text('{what}, {place} of {total}', {
      what: this.nameOf(id),
      place,
      total,
    });

  protected kindsFor(block: ContentBlock): readonly BlockKind[] {
    return kindsLike(block.kind).filter((kind) => this.kinds().includes(kind));
  }

  /** Letters of one word are undone together, everything else one by one. */
  protected write(block: ContentBlock): void {
    if (
      block.kind === 'text' &&
      toPlainText(block.text) === '/' &&
      this.kinds().length > 1
    ) {
      this.menuAfter.set(block.id);
      block = { ...block, text: { lines: [] } };
    }
    this.apply(
      this.value().map((one) => (one.id === block.id ? block : one)),
      Date.now(),
    );
  }

  protected insert(kind: BlockKind): void {
    const { blocks, id } = insertBlock(
      this.value(),
      kind,
      this.menuAfter(),
      this.taken(),
    );
    this.menuAfter.set(undefined);
    this.apply(blocks);
    this.focus(id);
    if (kind === 'widget') this.askForWidget(id);
  }

  protected closeMenu(): void {
    const id = this.menuAfter();
    this.menuAfter.set(undefined);
    if (id) this.focus(id);
  }

  protected move(id: string, by: number): void {
    this.apply(moveBlock(this.value(), id, by));
    this.focus(id);
  }

  protected copy(id: string): void {
    this.apply(duplicateBlock(this.value(), id, this.taken()));
  }

  protected remove(id: string): void {
    const at = this.ids().indexOf(id);
    this.apply(this.value().filter((block) => block.id !== id));
    const next = this.ids()[Math.min(at, this.ids().length - 1)];
    if (next) this.focus(next);
  }

  protected turn(block: ContentBlock, kind: BlockKind): void {
    this.apply(
      this.value().map((one) =>
        one.id === block.id ? turnInto(block, kind) : one,
      ),
    );
    this.focus(block.id);
  }

  protected sort(ids: readonly string[]): void {
    // One step to undo, however many places it passed on its way.
    this.apply(sortBlocks(this.value(), ids), Date.now());
  }

  protected askForWidget(id: string): void {
    this.widgetWanted.emit((placement) =>
      this.apply(
        this.value().map((one) =>
          one.id === id && one.kind === 'widget' ? { ...one, placement } : one,
        ),
      ),
    );
  }

  protected travel(direction: 'undo' | 'redo'): void {
    const blocks = this.history[direction](this.value());
    if (!blocks) return;
    this.value.set(blocks);
    this.steps.set(this.history.steps);
  }

  protected press(event: KeyboardEvent): void {
    const id = this.current();
    const isMove = event.key === 'ArrowUp' || event.key === 'ArrowDown';
    if (event.altKey && isMove && id && !this.disabled()) {
      event.preventDefault();
      this.move(id, event.key === 'ArrowUp' ? -1 : 1);
    }
    // The text editor has a history of its own while somebody writes in it.
    if (event.defaultPrevented || !(event.ctrlKey || event.metaKey)) return;
    const key = event.key.toLowerCase();
    if (key !== 'z' && key !== 'y') return;
    event.preventDefault();
    this.travel(key === 'y' || event.shiftKey ? 'redo' : 'undo');
  }

  private apply(blocks: readonly ContentBlock[], typedAt?: number): void {
    const before = this.value();
    if (this.disabled() || blocks === before) return;
    this.history.remember(before, typedAt);
    this.steps.set(this.history.steps);
    this.value.set(blocks);
  }

  /** "Heading: Before winter", so nobody has to guess which one it is. */
  private nameOf(id: string): string {
    const block = this.byId().get(id);
    if (!block) return '';
    const name = this.texts.text(infoOf(block.kind).name);
    const words = isEmptyBlock(block) ? '' : wordsOfBlock(block);
    return words ? `${name}: ${shorten(words, 40)}` : name;
  }

  private focus(id: string): void {
    this.current.set(id);
    afterNextRender(
      () =>
        this.host.nativeElement
          .querySelector<HTMLElement>(
            `[data-block="${id}"] core-block-fields :is(input, textarea, [contenteditable='true'], button)`,
          )
          ?.focus(),
      { injector: this.injector },
    );
  }
}
