import {
  Component,
  ElementRef,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  Canvas,
  CanvasItem,
  guidesOf,
} from '@marketplace/design-system/canvas';
import { PictureArtwork } from '@marketplace/content/media/ui';
import { Part, PictureMark } from '@marketplace/content/media/util';
import { PictureEditing } from '../picture-editing';
import { MARK_NAMES } from '../mark-names';

const ALL: Part = { x: 0, y: 0, width: 1, height: 1 };

interface PlacedMark extends PictureMark {
  readonly label: string;
}

/** The picture, with whatever the chosen tool lets people pull at. */
@Component({
  selector: 'content-edit-stage',
  imports: [Canvas, CanvasItem, PictureArtwork, TextPipe],
  templateUrl: './edit-stage.html',
  styleUrl: './edit-stage.scss',
})
export class EditStage {
  protected readonly editing = inject(PictureEditing);
  private readonly texts = inject(Texts);
  private readonly artwork = viewChild.required(PictureArtwork, {
    read: ElementRef<SVGSVGElement>,
  });

  /** What is in view, in shares: all of it while cutting, what is left of it after. */
  private readonly part = computed(() =>
    this.editing.tool() === 'crop' ? ALL : this.editing.edit().crop,
  );
  protected readonly shown = this.part;
  /** What is in view, in pixels of the picture. */
  protected readonly frame = computed(() =>
    toPixels(this.part(), this.whole()),
  );
  private readonly whole = computed(() => ({ ...ALL, ...this.editing.size() }));

  protected readonly crop = computed(() =>
    toPixels(this.editing.edit().crop, this.whole()),
  );
  /** Darkens what is cut off. */
  protected readonly outside = computed(() => {
    const { width, height } = this.frame();
    const { x, y, width: w, height: h } = this.crop();
    return `M0 0H${width}V${height}H0ZM${x} ${y}V${y + h}H${x + w}V${y}Z`;
  });

  protected readonly marks = computed((): readonly PlacedMark[] =>
    this.editing.edit().marks.map((mark, index) => ({
      ...mark,
      ...this.inFrame(mark),
      label: `${this.texts.text(MARK_NAMES[mark.kind].label)} ${index + 1}`,
    })),
  );
  protected readonly focus = computed(() => {
    const { x, y } = this.editing.edit().focus ?? this.middle();
    return this.inFrame({ x, y, width: 0, height: 0 });
  });
  protected readonly guides = computed(() => {
    const { width, height } = this.frame();
    const whole = { x: 0, y: 0, width, height };
    return this.editing.tool() === 'mark'
      ? guidesOf([whole, ...this.marks()])
      : guidesOf([whole]);
  });

  protected readonly labels = computed(() => ({
    zoomIn: this.texts.text('Look closer'),
    zoomOut: this.texts.text('Look from further away'),
    fit: this.texts.text('Show all of it'),
    resize: this.texts.text('Make it larger or smaller'),
  }));

  /** The drawing itself, to make a file of it. */
  drawing(): SVGSVGElement {
    return this.artwork().nativeElement;
  }

  /** One side after the other changes while somebody pulls, in pixels. */
  protected pullCrop(side: keyof Part, pixels: number): void {
    const { crop } = this.editing.edit();
    if (this.crop()[side] === pixels) return;
    this.editing.cut({ ...crop, [side]: this.share(side, pixels) }, true);
  }

  protected pullMark(mark: PlacedMark, side: keyof Part, pixels: number): void {
    if (mark[side] === pixels) return;
    const start = side === 'x' || side === 'y' ? this.part()[side] : 0;
    this.editing.changeMark(
      mark.id,
      { [side]: start + this.share(side, pixels) },
      true,
    );
  }

  protected removeMark(event: Event, { id }: PlacedMark): void {
    event.preventDefault();
    this.editing.removeMark(id);
  }

  protected pressed({ x, y }: { x: number; y: number }): void {
    if (this.editing.tool() === 'focus') {
      this.look(x, y);
    } else {
      this.editing.chosenMarkId.set(undefined);
    }
  }

  /** Says what matters, in pixels of what is in view. */
  protected look(x: number, y: number): void {
    const part = this.part();
    const { width, height } = this.editing.size();
    const within = (share: number) => Math.min(1, Math.max(0, share));
    const focus = {
      x: within(part.x + x / width),
      y: within(part.y + y / height),
    };
    const edit = this.editing.edit();
    if (edit.focus?.x === focus.x && edit.focus.y === focus.y) return;
    this.editing.change({ ...edit, focus }, true);
  }

  private middle() {
    const { x, y, width, height } = this.part();
    return { x: x + width / 2, y: y + height / 2 };
  }

  private inFrame(part: Part): Part {
    const start = this.part();
    return toPixels(
      { ...part, x: part.x - start.x, y: part.y - start.y },
      this.whole(),
    );
  }

  private share(side: keyof Part, pixels: number): number {
    const { width, height } = this.editing.size();
    return pixels / (side === 'x' || side === 'width' ? width : height);
  }
}

function toPixels(
  part: Part,
  { width, height }: { width: number; height: number },
): Part {
  const round = (number: number) => Number(number.toFixed(3));
  return {
    x: round(part.x * width),
    y: round(part.y * height),
    width: round(part.width * width),
    height: round(part.height * height),
  };
}
