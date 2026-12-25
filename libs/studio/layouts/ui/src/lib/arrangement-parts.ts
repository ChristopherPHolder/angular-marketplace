import { NamedChoice } from '@marketplace/core/layout/ui';
import {
  OptionsDeclaration,
  SharedOnPage,
} from '@marketplace/core/layout/util';
import { WidgetSettings } from '@marketplace/core/widgets/util';
import { WidgetToChoose } from '@marketplace/studio/widget-library/ui';

export interface WidgetToPlace extends WidgetToChoose {
  /** The first one is what it looks like when nobody chooses. */
  readonly designs?: readonly string[];
  /** What it shares with other widgets on its page. */
  readonly onPage?: SharedOnPage;
}

/** What there is to arrange a page with. `arrangementParts()` gives it. */
export interface ArrangementParts {
  arrangements(): readonly { readonly name: string; readonly label: string }[];
  widgets(): readonly WidgetToPlace[];
  /** The groups of people this market has. */
  audiences(): readonly NamedChoice[];
  /** The kinds of listing this market has. */
  listingTypes(): readonly NamedChoice[];
  /** What can be chosen about an arrangement, if there is anything. */
  optionsOf(arrangement: string): Promise<OptionsDeclaration | undefined>;
  /** What can be chosen about a widget, if there is anything. */
  settingsOf(widget: string): Promise<WidgetSettings | undefined>;
}
