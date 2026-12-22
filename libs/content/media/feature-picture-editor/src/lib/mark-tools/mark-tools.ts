import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { ColorPicker } from '@marketplace/design-system/color-picker';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import {
  MARK_COLORS,
  MARK_KINDS,
  MarkKind,
  PictureMark,
  newMark,
} from '@marketplace/content/media/util';
import { MARK_NAMES } from '../mark-names';
import { PictureEditing } from '../picture-editing';

/** Where an arrow can point, one after the other. */
const TIPS = [
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 },
  { x: 0, y: 0 },
] as const;

/** Draws on the picture: arrows, frames, words, and what nobody should read. */
@Component({
  selector: 'content-mark-tools',
  imports: [Button, ColorPicker, FormField, Icon, Input, TextPipe],
  template: `
    <div class="row" role="group" [attr.aria-label]="'What to draw' | text">
      @for (kind of kinds; track kind) {
        <button type="button" dsButton variant="secondary" (click)="add(kind)">
          <ds-icon [name]="names[kind].icon" />
          {{ names[kind].label | text }}
        </button>
      }
    </div>
    @if (editing.chosenMark(); as mark) {
      @if (mark.kind === 'text' || mark.kind === 'number') {
        <ds-form-field [label]="names[mark.kind].label | text">
          <input
            dsInput
            maxlength="80"
            [value]="mark.text ?? ''"
            (valueChange)="write(mark, $event)"
          />
        </ds-form-field>
      }
      @if (mark.kind === 'arrow') {
        <button type="button" dsButton variant="secondary" (click)="turn(mark)">
          <ds-icon name="refresh" /> {{ 'Point somewhere else' | text }}
        </button>
      }
      @if (mark.kind !== 'hide') {
        <ds-color-picker
          [label]="'Color' | text"
          [customLabel]="'Another color' | text"
          [codeLabel]="'Code of the color' | text"
          [swatches]="colors()"
          [value]="mark.color"
          (valueChange)="paint(mark, $event)"
        />
      }
      <button
        type="button"
        dsButton
        variant="ghost"
        (click)="editing.removeMark(mark.id)"
      >
        <ds-icon name="trash" /> {{ 'Remove what is chosen' | text }}
      </button>
    } @else {
      <p>
        {{
          'Add something, then drag it to its place. Press it to change it.'
            | text
        }}
      </p>
    }
  `,
  styleUrl: '../tools.scss',
})
export class MarkTools {
  protected readonly editing = inject(PictureEditing);
  private readonly market = inject(MarketStore);
  private readonly texts = inject(Texts);

  protected readonly kinds = MARK_KINDS;
  protected readonly names = MARK_NAMES;
  /** The color of the market first, when it has one that a file can be drawn with. */
  protected readonly colors = computed(() => {
    const own = this.market.configuration().theme['color-primary'];
    const all = /^#[\da-f]{6}$/i.test(own ?? '')
      ? [own, ...MARK_COLORS]
      : MARK_COLORS;
    return [...new Set(all)].map((color) => ({
      color,
      label: this.texts.text(NAMES[color] ?? 'The color of the market'),
    }));
  });
  /** What was used last is probably wanted again. */
  private color = MARK_COLORS[0];

  protected add(kind: MarkKind): void {
    const { crop, marks } = this.editing.edit();
    const { width, height } = this.editing.size();
    const mark = newMark(kind, this.color, marks, {
      view: crop,
      ratio: width / height,
    });
    this.editing.addMark(
      kind === 'text' ? { ...mark, text: this.texts.text('Look here') } : mark,
    );
  }

  protected write({ id, text }: PictureMark, next: string): void {
    if (text !== next) this.editing.changeMark(id, { text: next }, true);
  }

  protected paint({ id, color }: PictureMark, next: string): void {
    if (!next || color === next) return;
    this.color = next;
    this.editing.changeMark(id, { color: next }, true);
  }

  protected turn({ id, tip }: PictureMark): void {
    const at = TIPS.findIndex(({ x, y }) => x === tip?.x && y === tip.y);
    this.editing.changeMark(id, { tip: TIPS[(at + 1) % TIPS.length] });
  }
}

const NAMES: Readonly<Record<string, string>> = {
  '#e11d48': 'Red',
  '#f59e0b': 'Orange',
  '#16a34a': 'Green',
  '#2563eb': 'Blue',
  '#111827': 'Black',
  '#ffffff': 'White',
};
