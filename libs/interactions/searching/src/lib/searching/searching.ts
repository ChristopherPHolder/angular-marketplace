import {
  DestroyRef,
  Directive,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { SearchingChoice, searching } from '../searching';

/** Milliseconds without a key before we search. */
const TYPING_PAUSE = 250;

/**
 * For a search field. It says when to search, the way the market chose:
 *
 * ```html
 * <input
 *   interactionSearching
 *   [current]="query.text()"
 *   (searched)="query.search($event)"
 *   (opened)="fullScreen.open()"
 * />
 * ```
 *
 * With `full-screen` the field in the header only says `opened`. The one in the
 * full-screen search has `inFullScreen` and searches as you type.
 */
@Directive({
  selector: 'input[interactionSearching]',
  exportAs: 'interactionSearching',
  host: {
    type: 'search',
    enterkeyhint: 'search',
    '[attr.aria-haspopup]': "opensFullScreen() ? 'dialog' : null",
    '[readOnly]': 'opensFullScreen()',
    '(click)': 'open()',
    '(input)': 'type($event)',
    '(compositionend)': 'type($event)',
    '(keydown.enter)': 'enter($event)',
  },
})
export class Searching {
  private readonly interactions = inject(Interactions);
  private readonly field = inject<ElementRef<HTMLInputElement>>(ElementRef);

  /** Overrules what the market chose, for this field only. */
  readonly interactionSearching = input<SearchingChoice | ''>('');
  /** What the results show now, so the same search isn't done twice. */
  readonly current = input('');
  readonly inFullScreen = input(false, { transform: booleanAttribute });

  /** What to search for. Empty when somebody cleared the field. */
  readonly searched = output<string>();
  /** Show the full-screen search. */
  readonly opened = output();

  readonly choice = computed(
    () => this.interactionSearching() || this.interactions.choice(searching),
  );
  protected readonly opensFullScreen = computed(
    () => this.choice() === 'full-screen' && !this.inFullScreen(),
  );
  private readonly last = linkedSignal(() => this.current());
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected open(): void {
    // Not on focus: moving through the page with tab would open it by surprise.
    if (this.opensFullScreen()) this.opened.emit();
  }

  protected type(event: Event): void {
    clearTimeout(this.timer);
    // Halfway through a Chinese or Korean character there is nothing to search yet.
    if ((event as InputEvent).isComposing) return;
    const search = searchFor(this.field.nativeElement.value);
    // The browser's own cross clears the field, and should clear the results.
    if (search === '') return this.search(search);
    if (search === undefined || this.choice() === 'on-enter') return;
    this.timer = setTimeout(() => this.search(search), TYPING_PAUSE);
  }

  protected enter(event: Event): void {
    if ((event as KeyboardEvent).isComposing) return;
    if (this.opensFullScreen()) {
      event.preventDefault();
      return this.open();
    }
    clearTimeout(this.timer);
    // Somebody who presses enter means it, even with one letter.
    const text = this.field.nativeElement.value;
    this.search(searchFor(text) ?? text.trim());
  }

  private search(search: string): void {
    if (search === this.last()) return;
    this.last.set(search);
    this.searched.emit(search);
  }
}

/**
 * What to search for while somebody types. `undefined` means not yet: a single
 * letter finds everything. In Chinese or Japanese one character is a word.
 */
function searchFor(text: string): string | undefined {
  const search = text.trim().replace(/\s+/g, ' ');
  const isWord = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
  return search.length === 1 && !isWord.test(search) ? undefined : search;
}
