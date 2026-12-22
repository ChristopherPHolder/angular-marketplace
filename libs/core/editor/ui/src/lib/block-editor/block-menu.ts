import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  viewChild,
} from '@angular/core';
import { BlockKind } from '@marketplace/core/editor/util';
import { Texts } from '@marketplace/core/localization/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { KIND_INFOS } from './block-kinds';

/** Chooses what to put in next, by typing or by looking. */
@Component({
  selector: 'core-block-menu',
  imports: [Icon, TextPipe],
  templateUrl: './block-menu.html',
  styleUrl: './block-menu.scss',
  host: { '(keydown.escape)': '$event.stopPropagation(); dismissed.emit()' },
})
export class BlockMenu {
  private readonly texts = inject(Texts);

  readonly kinds = input.required<readonly BlockKind[]>();
  readonly chosen = output<BlockKind>();
  readonly dismissed = output<void>();

  protected readonly listId = inject(UniqueIds).next('core-block-menu');
  protected readonly typed = linkedSignal(() => (this.kinds(), ''));
  /** In the words of the market, so people find it in their own language. */
  protected readonly found = computed(() => {
    const words = this.typed().trim().toLowerCase();
    return KIND_INFOS.filter(({ kind }) => this.kinds().includes(kind)).filter(
      ({ name, also }) =>
        `${name} ${this.texts.text(name)} ${also}`
          .toLowerCase()
          .includes(words),
    );
  });
  protected readonly active = linkedSignal(() => (this.found(), 0));

  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');

  constructor() {
    afterNextRender(() => this.field().nativeElement.focus());
  }

  protected step(event: Event, by: number): void {
    event.preventDefault();
    const { length } = this.found();
    if (length) this.active.update((at) => (at + by + length) % length);
  }

  protected choose(event: Event): void {
    event.preventDefault();
    const info = this.found()[this.active()];
    if (info) this.chosen.emit(info.kind);
  }
}
