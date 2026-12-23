import { Component, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Dropdown } from '@marketplace/design-system/dropdown';
import { Icon } from '@marketplace/design-system/icon';
import { MenuGroup, MenuItem } from '@marketplace/design-system/menu';
import { Toolbar, ToolbarButton } from '@marketplace/design-system/toolbar';
import { LandmarkKind } from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { LANDMARK_NAMES, UndoButtons } from '@marketplace/venues/halls/ui';
import { NewThing } from '@marketplace/venues/halls/util';

const PARTS: readonly { readonly kind: NewThing; readonly label: string }[] = [
  { kind: 'rows', label: 'Rows' },
  { kind: 'table', label: 'Round table' },
  { kind: 'long-table', label: 'Long table' },
  { kind: 'standing', label: 'Standing area' },
];

/** What can be put into the hall, and the way back. */
@Component({
  selector: 'venues-plan-toolbar',
  imports: [
    UndoButtons,
    Button,
    Dropdown,
    Icon,
    MenuGroup,
    MenuItem,
    TextPipe,
    Toolbar,
    ToolbarButton,
  ],
  templateUrl: './plan-toolbar.html',
  styleUrl: './plan-toolbar.scss',
})
export class PlanToolbar {
  readonly isMarking = input.required<boolean>();
  readonly added = output<NewThing>();
  readonly marking = output<boolean>();

  protected readonly draft = inject(PlanDraft);
  protected readonly parts = PARTS;
  protected readonly landmarks = Object.entries(LANDMARK_NAMES).map(
    ([kind, label]) => ({ kind: kind as LandmarkKind, label }),
  );
}
