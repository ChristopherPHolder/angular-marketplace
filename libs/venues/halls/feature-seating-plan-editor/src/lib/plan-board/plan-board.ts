import {
  Component,
  computed,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { Canvas, CanvasItem } from '@marketplace/design-system/canvas';
import {
  HallLandmarkDrawing,
  HallPartDrawing,
} from '@marketplace/design-system/hall-plan';
import {
  HallLandmark,
  HallPart,
  HallPoint,
} from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { HallTexts } from '@marketplace/venues/halls/ui';
import { PLAN_STEP, PlanThing, isPart } from '@marketplace/venues/halls/util';
import { OutlineHandles } from '../outline-handles/outline-handles';
import { TurnHandle } from '../turn-handle/turn-handle';

const MIDDLE: HallPoint = { x: 0, y: 0 };

interface Placed {
  readonly id: string;
  readonly name: string;
  readonly at: HallPoint;
  readonly isChosen: boolean;
  /** The same thing around its own middle: the canvas moves it to its place. */
  readonly part?: HallPart;
  readonly landmark?: HallLandmark;
}

/** The hall from above. Everything in it can be chosen, moved and turned. */
@Component({
  selector: 'venues-plan-board',
  imports: [
    Canvas,
    CanvasItem,
    HallLandmarkDrawing,
    HallPartDrawing,
    OutlineHandles,
    TurnHandle,
  ],
  templateUrl: './plan-board.html',
  styleUrl: './plan-board.scss',
})
export class PlanBoard {
  readonly label = input.required<string>();
  /** Somebody pressed where nothing is. */
  readonly pressed = output<HallPoint>();

  protected readonly draft = inject(PlanDraft);
  protected readonly texts = inject(HallTexts);
  private readonly canvas = viewChild.required(Canvas);
  protected readonly step = PLAN_STEP;

  protected readonly placed = computed((): readonly Placed[] => {
    const { parts, landmarks } = this.draft.plan();
    const floor = this.draft.floor();
    const chosen = this.draft.chosen();
    const isHere = (thing: PlanThing) =>
      !floor || !thing.floor || thing.floor === floor;
    return [...landmarks, ...parts].filter(isHere).map((thing) => ({
      id: thing.id,
      name: thing.name ?? this.nameOf(thing),
      at: thing.at,
      isChosen: chosen.has(thing.id),
      ...(isPart(thing)
        ? { part: { ...thing, at: MIDDLE } }
        : { landmark: { ...thing, at: MIDDLE } }),
    }));
  });
  protected readonly only = this.draft.only;
  protected readonly isBent = computed(() => {
    const thing = this.only();
    return thing && 'outline' in thing ? thing : undefined;
  });

  /** Where something new goes, so that it is in view. */
  middle(): HallPoint {
    const { width, depth } = this.draft.plan();
    const { zoom, x, y } = this.canvas().view();
    if (this.canvas().zoom() === undefined) {
      return { x: width / 2, y: depth / 2 };
    }
    const at = (corner: number, size: number) =>
      Math.min(size, Math.max(0, (200 - corner) / zoom));
    return { x: at(x, width), y: at(y, depth) };
  }

  show(id: string): void {
    const thing = this.placed().find((one) => one.id === id);
    if (thing) this.canvas().show(thing.at);
  }

  protected nameOf(thing: PlanThing): string {
    return isPart(thing)
      ? thing.name
      : (thing.name ?? this.texts.landmarks()[thing.kind]);
  }

  protected move({ id, at }: Placed, to: HallPoint): void {
    if (!this.draft.chosen().has(id)) this.draft.choose([id]);
    this.draft.moveBy({ x: to.x - at.x, y: to.y - at.y });
  }

  protected press(at: HallPoint): void {
    this.draft.choose([]);
    this.pressed.emit(at);
  }
}
