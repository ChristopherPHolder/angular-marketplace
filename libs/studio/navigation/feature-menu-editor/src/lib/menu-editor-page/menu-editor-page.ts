import {
  Component,
  computed,
  inject,
  input,
  numberAttribute,
  signal,
} from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Combobox } from '@marketplace/design-system/combobox';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon, ICON_NAMES } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { SearchField } from '@marketplace/design-system/search-field';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { MenuStore } from '@marketplace/studio/navigation/data-access';

/** One line of the menu. */
@Component({
  selector: 'studio-menu-editor-page',
  imports: [
    Combobox,
    DraftEditor,
    EmptyState,
    FormField,
    Icon,
    Input,
    MarketLink,
    PageHeading,
    PageLayout,
    SearchField,
    Slot,
    TextPipe,
  ],
  templateUrl: './menu-editor-page.html',
  styleUrl: './menu-editor-page.scss',
})
export class MenuEditorPage {
  protected readonly editing = editSections(
    'studio.navigation.manage',
    'navigation',
  );
  /** From the address, such as `?line=2`. The first one is 0. */
  readonly line = input(0, { transform: numberAttribute });

  protected readonly menu = inject(MenuStore);
  private readonly texts = inject(Texts);
  protected readonly item = computed(() => this.menu.items().at(this.line()));
  protected readonly choices = computed(() => {
    const known = this.menu
      .pages()
      .map(({ path = '', label }) => ({ value: `/${path}`, label }));
    const now = `/${this.item()?.path ?? ''}`;
    // Such as one category, which is no page of its own.
    return known.some(({ value }) => value === now)
      ? known
      : [{ value: now, label: now }, ...known];
  });
  protected readonly pageNote = computed(() =>
    this.item()?.module
      ? this.texts.text('It hides when this part of the business is off.')
      : '',
  );

  protected readonly wanted = signal('');
  protected readonly icons = computed(() =>
    ICON_NAMES.filter((name) => name.includes(this.wanted().toLowerCase())),
  );

  constructor() {
    describePage(() => ({
      title: 'Menu editor',
      description: 'What it says, where it leads, and the picture beside it.',
      isPrivate: true,
    }));
  }

  protected rename(label: string): void {
    if (label.trim()) this.menu.change(this.line(), { label: label.trim() });
  }

  protected lead(address: string): void {
    if (address) this.menu.lead(this.line(), address.slice(1));
  }
}
