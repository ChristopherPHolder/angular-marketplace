import {
  Component,
  DOCUMENT,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import {
  EMPTY_TEXT,
  EditHistory,
  LineKind,
  RichText,
  TextEdit,
  TextMark,
  cleanText,
  fromPlainText,
  hasMark,
  insertLines,
  isEmptyText,
  kindAt,
  linkAt,
  linkFrom,
  setKind,
  setLink,
  toggleMark,
} from '@marketplace/core/editor/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { drawLines, readLines, readSelection, select } from './lines-in-page';

const START = { line: 0, offset: 0 };

/**
 * Writes text with a little formatting. Works with `[formField]`. The browser
 * handles typing; everything else changes the data, which is then drawn again.
 */
@Component({
  selector: 'core-rich-text-editor',
  imports: [TextPipe],
  templateUrl: './rich-text-editor.html',
  styleUrl: './rich-text-editor.scss',
})
export class RichTextEditor {
  /** What the text is about, such as "Description". */
  readonly label = input.required<string>();
  readonly value = model<RichText>(EMPTY_TEXT);
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly withPictures = input(false);

  /** Upload or pick one, then call the function to put it into the text. */
  readonly pictureWanted = output<(picture: Picture) => void>();
  /** Somebody was here and left again. */
  readonly touch = output<void>();

  protected readonly kinds: readonly { kind: LineKind; name: string }[] = [
    { kind: 'paragraph', name: 'Text' },
    { kind: 'heading', name: 'Heading' },
    { kind: 'subheading', name: 'Small heading' },
    { kind: 'quote', name: 'Quote' },
    { kind: 'bullet', name: 'List' },
    { kind: 'number', name: 'Numbered list' },
  ];
  /** The address somebody is typing, or nothing when they aren't. */
  protected readonly link = signal<string | undefined>(undefined);
  protected readonly isLinkWrong = signal(false);

  private readonly page = inject(DOCUMENT);
  private readonly paper = viewChild.required<ElementRef<HTMLElement>>('paper');
  private readonly selection = signal({ from: START, to: START });
  private readonly history = new EditHistory<TextEdit>();
  /** What the page shows. The browser draws letters before we know of them. */
  private drawn: RichText | undefined;

  protected readonly now = computed<TextEdit>(() => ({
    text: this.value(),
    selection: this.selection(),
  }));
  protected readonly isEmpty = computed(
    () => isEmptyText(this.value()) && this.kind() === 'paragraph',
  );
  protected readonly kind = computed(() =>
    this.value().lines.length ? kindAt(this.now()) : 'paragraph',
  );
  protected readonly isBold = computed(() => hasMark(this.now(), 'bold'));
  protected readonly isItalic = computed(() => hasMark(this.now(), 'italic'));
  protected readonly hasLink = computed(() => !!linkAt(this.now()));

  constructor() {
    // Only in the browser. The server can't edit, and has nothing to match.
    afterRenderEffect(() => {
      const text = this.value();
      if (text !== this.drawn) untracked(() => this.draw(text));
    });
  }

  /** The browser changed the page: read what it says now. */
  protected typed(): void {
    const paper = this.paper().nativeElement;
    this.history.remember(this.now(), Date.now());
    const text = { lines: readLines(paper) };
    // The first letter in an empty editor, or nothing left at all.
    if (paper.firstElementChild) this.drawn = text;
    this.value.set(text);
    this.follow();
    if (!this.drawn || this.drawn !== text) {
      this.draw(text);
      select(paper, this.selection());
    }
  }

  /** Remembers what is selected, as buttons take the focus away. */
  protected follow(): void {
    const selection = readSelection(this.paper().nativeElement);
    if (selection) this.selection.set(selection);
  }

  protected keepSelection(event: MouseEvent): void {
    const isButton = (event.target as Element).closest('button');
    if (isButton) event.preventDefault();
  }

  protected mark(mark: TextMark): void {
    this.apply(toggleMark(this.now(), mark));
  }

  protected turnInto(kind: string): void {
    const known = this.kinds.find((one) => one.kind === kind);
    if (known) this.apply(setKind(this.withLine(), known.kind));
  }

  protected startLink(): void {
    this.isLinkWrong.set(false);
    this.link.set(linkAt(this.now()) ?? '');
  }

  protected finishLink(typed: string): void {
    const link = linkFrom(typed);
    this.isLinkWrong.set(!!typed.trim() && !link);
    if (this.isLinkWrong()) return;
    this.link.set(undefined);
    this.apply(setLink(this.now(), link));
  }

  protected askForPicture(): void {
    this.pictureWanted.emit((picture) => {
      const { lines } = cleanText({
        lines: [{ kind: 'picture', picture }],
      });
      this.apply(insertLines(this.withLine(), lines));
    });
  }

  protected paste(event: ClipboardEvent): void {
    event.preventDefault();
    const html = event.clipboardData?.getData('text/html');
    const plain = event.clipboardData?.getData('text/plain') ?? '';
    // A document of its own: nothing in it loads or runs.
    const lines = html
      ? readLines(new DOMParser().parseFromString(html, 'text/html').body, {
          isPasted: true,
        })
      : fromPlainText(plain).lines;
    this.apply(insertLines(this.withLine(), lines));
  }

  protected press(event: KeyboardEvent): void {
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
    const key = event.key.toLowerCase();
    const actions: Readonly<Record<string, () => void>> = {
      b: () => this.mark('bold'),
      i: () => this.mark('italic'),
      k: () => this.startLink(),
      y: () => this.travel('redo'),
      z: () => this.travel(event.shiftKey ? 'redo' : 'undo'),
    };
    if (!actions[key]) return;
    event.preventDefault();
    actions[key]();
  }

  protected travel(direction: 'undo' | 'redo'): void {
    const edit = this.history[direction](this.now());
    if (edit) this.show(edit);
  }

  private apply(edit: TextEdit): void {
    if (this.disabled()) return;
    this.history.remember(this.now());
    this.show(edit);
  }

  private show({ text, selection }: TextEdit): void {
    this.value.set(text);
    this.selection.set(selection);
    this.draw(text);
    const paper = this.paper().nativeElement;
    paper.focus();
    select(paper, selection);
  }

  private draw(text: RichText): void {
    const { lines } = withLine(text);
    this.paper().nativeElement.replaceChildren(...drawLines(this.page, lines));
    this.drawn = text;
  }

  /** An empty text has no line to change yet. */
  private withLine(): TextEdit {
    const { text, selection } = this.now();
    return { text: withLine(text), selection };
  }
}

function withLine(text: RichText): RichText {
  return text.lines.length
    ? text
    : { lines: [{ kind: 'paragraph', text: [] }] };
}
