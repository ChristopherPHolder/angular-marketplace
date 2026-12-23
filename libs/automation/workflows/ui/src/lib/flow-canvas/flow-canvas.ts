import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  DrawnWay,
  Flow,
  FlowLink,
  FlowPoint,
  FlowProblem,
  FlowStep,
  STEP_SIZE,
  Spot,
  changeStep,
  drawWays,
  frameOf,
  pathBetween,
  stepAt,
  stepOf,
  stepSummary,
  stepTitle,
  valuesAt,
} from '@marketplace/automation/workflows/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  Canvas,
  CanvasItem,
  CanvasLinks,
} from '@marketplace/design-system/canvas';
import { Icon } from '@marketplace/design-system/icon';
import { StepCard, StepState } from '../step-card/step-card';

/** A line somebody pulls from a step, until they let go. */
interface Pull {
  readonly way: DrawnWay;
  readonly end: FlowPoint;
}

/** A finger that moves less than this wanted to press. In pixels. */
const STILL = 6;

/**
 * A workflow as a picture: its steps from top to bottom, and the ways between
 * them. Everybody can look around in it and choose a step. With `editable`,
 * steps move, and every way has a button: press it to put a step in, or pull it
 * to the step it should lead to.
 */
@Component({
  selector: 'automation-flow-canvas',
  imports: [Canvas, CanvasItem, CanvasLinks, Icon, StepCard, TextPipe],
  templateUrl: './flow-canvas.html',
  styleUrl: './flow-canvas.scss',
})
export class FlowCanvas {
  readonly flow = input.required<Flow>();
  /** Such as the name of the workflow. */
  readonly label = input.required<string>();
  readonly selected = input<string>();
  readonly editable = input(false);
  readonly problems = input<readonly FlowProblem[]>([]);
  /** How a run went, by the id of the step. Ways between two such steps stand out. */
  readonly states = input<Readonly<Record<string, StepState>>>({});

  /** A step, or nothing when somebody pressed beside them. */
  readonly chosen = output<string | undefined>();
  readonly moved = output<{ readonly id: string } & FlowPoint>();
  /** Somebody wants a step here. */
  readonly added = output<Spot>();
  readonly connected = output<FlowLink>();

  private readonly texts = inject(Texts);
  private readonly canvas = viewChild.required(Canvas);
  protected readonly size = STEP_SIZE;
  protected readonly frame = computed(() => frameOf(this.flow()));
  /** Where a step is while somebody drags it. */
  private readonly dragged = signal<
    Pick<FlowStep, 'id' | 'x' | 'y'> | undefined
  >(undefined);
  private readonly drawn = computed(() => {
    const { id = '', ...place } = this.dragged() ?? {};
    return changeStep(this.flow(), id, place);
  });
  protected readonly pull = signal<Pull | undefined>(undefined);
  protected readonly pullPath = computed(() => {
    const { way, end } = this.pull() ?? {};
    return way && end ? pathBetween(way.start, end) : undefined;
  });
  private pressedAt?: { readonly x: number; readonly y: number };
  private hasPulled = false;

  protected readonly steps = computed(() => {
    const { left, top } = this.frame();
    const flow = this.flow();
    const problems = this.problems().filter(({ level }) => level === 'error');
    return this.drawn().steps.map((step) => {
      const known = valuesAt(flow, step.id);
      const wrong = problems.filter(({ stepId }) => stepId === step.id).length;
      return {
        step,
        known,
        wrong,
        x: step.x - left,
        y: step.y - top,
        name: this.nameOf(step, known, wrong),
        state: this.states()[step.id],
      };
    });
  });

  /** What fails goes nowhere most of the time, so it only shows when it matters. */
  protected readonly ways = computed(() =>
    drawWays(this.drawn(), this.frame())
      .filter(
        ({ to, isUnusual, from }) =>
          to || (this.editable() && (!isUnusual || from === this.selected())),
      )
      .map((way) => ({
        ...way,
        id: `${way.from} ${way.port}`,
        isTaken: this.isTaken(way),
        addLabel: this.texts.text('Add a step after “{step}”, {way}', {
          step: this.titleOf(way.from),
          way: this.texts.text(way.label),
        }),
      })),
  );

  protected move(id: string, place: Partial<FlowPoint>): void {
    const { left, top } = this.frame();
    const step = stepOf(this.drawn(), id);
    if (!step) return;
    this.dragged.set({
      id,
      x: place.x === undefined ? step.x : place.x + left,
      y: place.y === undefined ? step.y : place.y + top,
    });
  }

  protected drop(id: string, { x, y }: FlowPoint): void {
    const { left, top } = this.frame();
    this.dragged.set(undefined);
    this.moved.emit({ id, x: x + left, y: y + top });
  }

  protected grab(event: PointerEvent): void {
    // The canvas would be pushed otherwise.
    event.preventDefault();
    this.hasPulled = false;
    this.pressedAt = { x: event.clientX, y: event.clientY };
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
  }

  protected pullTo(event: PointerEvent, way: DrawnWay): void {
    if (!this.pressedAt) return;
    const { x, y } = this.pressedAt;
    const far = Math.hypot(event.clientX - x, event.clientY - y);
    if (!this.hasPulled && far < STILL) return;
    this.hasPulled = true;
    this.pull.set({ way, end: this.canvas().pointAt(event) });
  }

  protected letGo(event: PointerEvent, { from, port }: DrawnWay): void {
    this.pressedAt = undefined;
    if (!this.pull()) return;
    this.pull.set(undefined);
    if (event.type !== 'pointerup') return;
    const point = this.canvas().pointAt(event);
    const target = stepAt(this.flow(), point, this.frame());
    if (target) this.connected.emit({ from, port, to: target.id });
  }

  protected add({ from, port }: DrawnWay): void {
    // A browser clicks after a pull, too.
    if (!this.hasPulled) this.added.emit({ from, port });
    this.hasPulled = false;
  }

  /** Pushes the canvas until this step is in view. */
  show(id: string): void {
    const step = stepOf(this.flow(), id);
    if (!step) return;
    const { left, top } = this.frame();
    this.canvas().show({
      x: step.x - left + STEP_SIZE.width / 2,
      y: step.y - top + STEP_SIZE.height / 2,
    });
  }

  private isTaken({ from, to }: DrawnWay): boolean {
    const states = this.states();
    const wasThere = (id?: string) =>
      id !== undefined && states[id] !== undefined && states[id] !== 'skipped';
    return wasThere(from) && wasThere(to);
  }

  private titleOf(id: string): string {
    const step = stepOf(this.flow(), id);
    return step ? this.texts.text(stepTitle(step)) : '';
  }

  private nameOf(
    step: FlowStep,
    known: ReturnType<typeof valuesAt>,
    wrong: number,
  ): string {
    const summary = stepSummary(step, known);
    return [
      this.texts.text(stepTitle(step)),
      summary && this.texts.phrase(summary),
      wrong > 0 && this.texts.text('{count} to correct', { count: wrong }),
    ]
      .filter(Boolean)
      .join(', ');
  }
}
