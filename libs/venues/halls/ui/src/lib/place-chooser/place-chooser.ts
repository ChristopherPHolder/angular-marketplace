import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  HallPlanView,
  PlaceColor,
  PlaceGrain,
  PlaceState,
} from '@marketplace/design-system/hall-plan';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Switch } from '@marketplace/design-system/switch';
import { HallPlan, capacityIn } from '@marketplace/toolkit/hall-plan';
import { FloorChoice } from '../floor-choice/floor-choice';
import { HallTexts } from '../hall-texts';

const GRAINS: readonly {
  readonly value: PlaceGrain;
  readonly label: string;
}[] = [
  { value: 'place', label: 'Seats' },
  { value: 'row', label: 'Rows' },
  { value: 'part', label: 'Whole parts' },
];

/**
 * Chooses many places at once: seats, rows, whole parts or everything in a
 * frame. What happens to them goes inside, as buttons.
 */
@Component({
  selector: 'venues-place-chooser',
  imports: [
    FloorChoice,
    HallPlanView,
    NumberPipe,
    SegmentedControl,
    SegmentedOption,
    Switch,
    TextPipe,
  ],
  template: `
    <div class="how">
      <venues-floor-choice [plan]="plan()" [(floor)]="floor" />
      <ds-segmented-control
        size="small"
        [label]="'What one press chooses' | text"
        [value]="grain()"
        (valueChange)="grow($event)"
      >
        @for (one of grains; track one.value) {
          <ds-segmented-option [value]="one.value">{{
            one.label | text
          }}</ds-segmented-option>
        }
      </ds-segmented-control>
      <ds-switch [(checked)]="isFraming">{{
        'Draw a frame around them' | text
      }}</ds-switch>
    </div>
    <ds-hall-plan
      [choosesTaken]="choosesTaken()"
      [plan]="plan()"
      [floor]="floor()"
      [label]="label() | text"
      [labels]="hallTexts.labels()"
      [help]="hallTexts.help()"
      [landmarkNames]="hallTexts.landmarks()"
      [textOf]="textOf() ?? nameOf()"
      [colors]="colors()"
      [states]="states()"
      [grain]="grain()"
      [framing]="isFraming()"
      [(selected)]="chosen"
    />
    <div class="actions">
      @if (!hidesCount()) {
        <span role="status">{{
          '{count} chosen' | text: { count: (count() | number) }
        }}</span>
      }
      <ng-content />
    </div>
  `,
  styleUrl: './place-chooser.scss',
})
export class PlaceChooser {
  readonly plan = input.required<HallPlan>();
  /** In English. It goes through the market's texts. */
  readonly label = input.required<string>();
  readonly colors = input<readonly PlaceColor[]>([]);
  readonly states = input<ReadonlyMap<string, PlaceState>>();
  readonly choosesTaken = input(false, { transform: booleanAttribute });
  /** Where the page itself says how many people it is for. */
  readonly hidesCount = input(false, { transform: booleanAttribute });
  /** Without it, a place only says where it is. */
  readonly textOf = input<(placeId: string) => string>();
  /** What one press takes at first. */
  readonly start = input<PlaceGrain>('place');
  readonly floor = model<string>();
  readonly chosen = model<readonly string[]>([]);

  protected readonly hallTexts = inject(HallTexts);
  private readonly view = viewChild.required(HallPlanView);
  protected readonly grains = GRAINS;
  protected readonly grain = linkedSignal(this.start);
  protected readonly isFraming = signal(false);
  protected readonly nameOf = computed(() => {
    const plan = this.plan();
    return (id: string) => this.hallTexts.nameOf(plan, id);
  });
  /** Where people stand is one place on the plan, but room for many. */
  protected readonly count = computed(() => {
    const room = new Map(
      this.plan().parts.map((part) => [part.id, capacityIn(part)]),
    );
    return this.chosen().reduce((sum, id) => sum + (room.get(id) ?? 1), 0);
  });

  /** Brings a place into view. */
  show(placeId: string): void {
    this.view().show(placeId);
  }

  protected grow(asked: string | null): void {
    this.grain.set(
      GRAINS.find(({ value }) => value === asked)?.value ?? 'place',
    );
  }
}
