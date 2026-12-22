import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { LinePair, compareLines } from '@marketplace/toolkit/text';
import { Icon } from '@marketplace/design-system/icon';

interface Row extends LinePair {
  /** Its number in each text. */
  readonly beforeLine?: number;
  readonly afterLine?: number;
  /** The first line of a change. */
  readonly change?: number;
}

/** Same lines in a row that are left out, and how many. */
interface Gap {
  readonly from: number;
  readonly length: number;
}

const isRow = (row: Row | Gap): row is Row => 'words' in row;

/**
 * Two texts next to each other, with what was added and what is gone. With
 * little room, or `inline`, they are one text. Long parts without a change are
 * folded away until somebody opens them.
 */
@Component({
  selector: 'ds-diff-view',
  imports: [Icon],
  templateUrl: './diff-view.html',
  styleUrl: './diff-view.scss',
  host: { '[class.inline]': "look() === 'inline'" },
})
export class DiffView {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly before = input.required<string>();
  readonly after = input.required<string>();
  /** Name the two sides, such as "What people see" and "Your draft". */
  readonly beforeLabel = input.required<string>();
  readonly afterLabel = input.required<string>();
  /** Read out before what is new and what is gone. */
  readonly addedLabel = input.required<string>();
  readonly removedLabel = input.required<string>();
  readonly previousLabel = input.required<string>();
  readonly nextLabel = input.required<string>();
  /** Shown when both are the same. */
  readonly sameLabel = input.required<string>();
  /** Such as "Show 12 lines that are the same". */
  readonly foldedText = input.required<(lines: number) => string>();
  readonly look = input<'side-by-side' | 'inline'>('side-by-side');
  /** Lines to keep around a change. */
  readonly around = input(2);

  protected readonly rows = computed(() =>
    numbered(compareLines(this.before(), this.after())),
  );
  protected readonly changes = computed(
    () => this.rows().filter(({ change }) => change !== undefined).length,
  );
  /** Which change somebody looks at. None at first. */
  protected readonly current = linkedSignal(() => (this.rows(), -1));
  private readonly unfolded = linkedSignal<readonly Row[], readonly number[]>({
    source: this.rows,
    computation: () => [],
  });
  protected readonly shown = computed((): readonly (Row | Gap)[] =>
    foldSame(this.rows(), this.around(), this.unfolded()),
  );

  protected readonly isRow = isRow;

  protected unfold({ from }: Gap): void {
    this.unfolded.update((all) => [...all, from]);
  }

  protected go(by: number): void {
    const count = this.changes();
    const next =
      (Math.max(this.current(), by < 0 ? 0 : -1) + by + count) % count;
    this.current.set(next);
    this.host.nativeElement
      .querySelector(`[data-change="${next}"]`)
      ?.scrollIntoView?.({ block: 'center' });
  }
}

function numbered(pairs: readonly LinePair[]): readonly Row[] {
  let [beforeLine, afterLine, change] = [0, 0, -1];
  return pairs.map((pair, index) => {
    const isStart =
      pair.kind !== 'same' && (pairs[index - 1]?.kind ?? 'same') === 'same';
    if (isStart) change++;
    return {
      ...pair,
      ...(pair.before !== undefined && { beforeLine: ++beforeLine }),
      ...(pair.after !== undefined && { afterLine: ++afterLine }),
      ...(isStart && { change }),
    };
  });
}

function foldSame(
  rows: readonly Row[],
  around: number,
  unfolded: readonly number[],
): readonly (Row | Gap)[] {
  const isNear = (at: number) =>
    rows
      .slice(Math.max(0, at - around), at + around + 1)
      .some(({ kind }) => kind !== 'same');
  const shown: (Row | Gap)[] = [];
  for (let at = 0; at < rows.length; at++) {
    if (isNear(at)) {
      shown.push(rows[at]);
      continue;
    }
    let end = at;
    while (end < rows.length && !isNear(end)) end++;
    // Hiding one line saves nothing.
    if (end - at < 2 || unfolded.includes(at)) {
      shown.push(...rows.slice(at, end));
    } else {
      shown.push({ from: at, length: end - at });
    }
    at = end - 1;
  }
  return shown;
}
