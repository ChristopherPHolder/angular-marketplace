import {
  Component,
  computed,
  effect,
  inject,
  resource,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { AccordionItem } from '@marketplace/design-system/accordion';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import { HallsStore, PlanDraft } from '@marketplace/venues/halls/data-access';
import { HallNumbers } from '@marketplace/venues/halls/ui';
import { NewThing } from '@marketplace/venues/halls/util';
import { ChosenPanel } from '../chosen-panel/chosen-panel';
import { HallSize } from '../hall-size/hall-size';
import { PlanBoard } from '../plan-board/plan-board';
import { PlanOutline } from '../plan-outline/plan-outline';
import { PlanProblems } from '../plan-problems/plan-problems';
import { PlanStarter } from '../plan-starter/plan-starter';
import { PlanToolbar } from '../plan-toolbar/plan-toolbar';
import { SeatMarker } from '../seat-marker/seat-marker';

/** Draws a hall: rows, tables, areas to stand in, and what is special about a seat. */
@Component({
  selector: 'venues-seating-plan-editor-page',
  imports: [
    AccordionItem,
    Alert,
    Button,
    ChosenPanel,
    HallNumbers,
    HallSize,
    LoadFailure,
    MarketLink,
    PageHeading,
    PageLayout,
    PlanBoard,
    PlanOutline,
    PlanProblems,
    PlanStarter,
    PlanToolbar,
    SeatMarker,
    SegmentedControl,
    SegmentedOption,
    Skeleton,
    Slot,
    TextPipe,
  ],
  providers: [PlanDraft],
  templateUrl: './seating-plan-editor-page.html',
  styleUrl: './seating-plan-editor-page.scss',
  host: {
    '(window:beforeunload)': 'warn($event)',
    '(keydown)': 'type($event)',
  },
})
export class SeatingPlanEditorPage {
  protected readonly id = injectRouteId();
  protected readonly draft = inject(PlanDraft);
  private readonly store = inject(HallsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.halls.manage'),
  );
  private readonly board = viewChild(PlanBoard);

  protected readonly hall = this.store.one(this.id);
  /** Without it, nobody can tell whether a change takes somebody's seat away. */
  protected readonly inUse = resource({
    params: this.id,
    loader: ({ params }) => this.store.placesInUse(params),
  });
  protected readonly isReady = signal(false);
  protected readonly isMarking = signal(false);
  /** An empty hall starts with a choice, until somebody made one. */
  private readonly hasStarted = signal(false);
  protected readonly isEmpty = computed(() => {
    const { parts, landmarks } = this.draft.plan();
    return !this.hasStarted() && !parts.length && !landmarks.length;
  });
  protected readonly saving = new Attempt();
  protected readonly isSaved = signal(false);

  constructor() {
    describePage(() => ({
      title: this.hall.hasValue()
        ? `${this.hall.value().name}: seating plan`
        : 'Seating plan',
      description: 'Where people sit and stand.',
      isPrivate: true,
    }));
    effect(() => {
      if (!this.hall.hasValue() || !this.inUse.hasValue()) return;
      const { plan } = this.hall.value();
      const inUse = this.inUse.value();
      // Loading again must not throw away what somebody drew in the meantime.
      if (untracked(this.isReady)) return;
      this.draft.start(plan, inUse);
      this.isReady.set(true);
    });
  }

  protected add(kind: NewThing): void {
    const { width, depth } = this.draft.plan();
    this.isMarking.set(false);
    this.draft.add(
      kind,
      this.board()?.middle() ?? { x: width / 2, y: depth / 2 },
    );
  }

  protected show(id: string): void {
    this.isMarking.set(false);
    this.board()?.show(id);
  }

  protected begin(plan: HallPlan): void {
    this.hasStarted.set(true);
    this.draft.edit(() => plan);
    this.draft.floor.set(plan.floors?.[0]);
  }

  protected async save(): Promise<void> {
    this.isSaved.set(
      await this.saving.run(async () => {
        await this.store.savePlan(this.id(), this.draft.plan());
        this.draft.markSaved();
      }),
    );
  }

  protected warn(event: BeforeUnloadEvent): void {
    if (this.draft.isChanged()) event.preventDefault();
  }

  protected type(event: KeyboardEvent): void {
    const isTyping = (event.target as Element).matches(
      'input, textarea, select',
    );
    if (event.defaultPrevented || isTyping || this.isMarking()) return;
    const isCommand = event.ctrlKey || event.metaKey;
    if (event.key === 'Delete' || event.key === 'Backspace') {
      this.draft.remove();
    } else if (event.key === 'Escape') {
      this.draft.choose([]);
    } else if (isCommand && event.key === 'z') {
      if (event.shiftKey) this.draft.redo();
      else this.draft.undo();
    } else if (isCommand && event.key === 'd') {
      this.draft.duplicate();
    } else {
      return;
    }
    event.preventDefault();
  }
}
