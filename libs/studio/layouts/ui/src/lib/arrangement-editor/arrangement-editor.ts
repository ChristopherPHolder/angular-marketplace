import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { OF_THE_LISTING, Slots } from '@marketplace/core/configuration/util';
import { toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import {
  DropArea,
  DropPlace,
  Dropped,
} from '@marketplace/design-system/drag-drop';
import { ArrangementParts } from '../arrangement-parts';
import { GroupDrawer } from '../group-drawer/group-drawer';
import { GroupEditor } from '../group-editor/group-editor';
import { Spot, canMove, duplicate, move, remove, replaceGroup } from '../spots';
import { WidgetDrawer } from '../widget-drawer/widget-drawer';

/**
 * What stands in every place of a page. Widgets and whole groups can be dragged
 * anywhere, and a widget opens to say how it looks.
 */
@Component({
  selector: 'studio-arrangement-editor',
  imports: [
    Button,
    DropArea,
    DropPlace,
    GroupDrawer,
    GroupEditor,
    TextPipe,
    WidgetDrawer,
  ],
  templateUrl: './arrangement-editor.html',
  styleUrl: './arrangement-editor.scss',
})
export class ArrangementEditor {
  private readonly texts = inject(Texts);

  readonly slots = input.required<Slots>();
  /** What the template calls them, in the order people read them. */
  readonly places = input.required<readonly string[]>();
  readonly parts = input.required<ArrangementParts>();
  /** Said about a place, by its name, such as what is there without anybody's doing. */
  readonly notes = input<Readonly<Record<string, string>>>({});
  /** A kind of listing can add something of its own to the page. */
  readonly forListings = input(false);
  readonly locked = input(false);
  readonly changed = output<Slots>();

  /** The widget somebody changes in the drawer, or where the next one goes. */
  protected readonly spot = signal<Spot | undefined>(undefined);
  /** The group somebody names, or says who sees it. */
  protected readonly group = signal<Spot | undefined>(undefined);

  protected readonly filled = computed(() =>
    this.places().map((name) => {
      const groups = this.slots()[name] ?? [];
      return {
        name,
        label: toWords(name),
        groups,
        hasMark: groups.some(({ arrange }) => arrange === OF_THE_LISTING),
      };
    }),
  );

  protected readonly fits = (from: Spot, to: Spot) =>
    canMove(this.slots(), from, to);
  protected readonly announce = (name: string, place?: string) =>
    place === undefined
      ? this.texts.text('{widget} is picked up. Choose a place.', {
          widget: name,
        })
      : `${name}: ${place}`;

  /** Opens one of the widgets or groups, for whoever found something about it. */
  open(spot: Spot): void {
    (spot.index === undefined ? this.group : this.spot).set(spot);
  }

  protected move({ item, place }: Dropped<Spot, Spot>): void {
    this.changed.emit(move(this.slots(), item, place));
  }

  protected mark(slot: string): void {
    const groups = this.slots()[slot] ?? [];
    const mark = { arrange: OF_THE_LISTING, widgets: [] };
    this.changed.emit({ ...this.slots(), [slot]: [...groups, mark] });
  }

  protected readonly replaceGroup = replaceGroup;
  protected readonly duplicate = duplicate;
  protected readonly remove = remove;
}
