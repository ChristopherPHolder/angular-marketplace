import { Component, computed, inject } from '@angular/core';
import { NavigationItem } from '@marketplace/core/configuration/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { Combobox } from '@marketplace/design-system/combobox';
import { DragList } from '@marketplace/design-system/drag-list';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon, IconName, isIconName } from '@marketplace/design-system/icon';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { MenuStore } from '@marketplace/studio/navigation/data-access';

/** Every line of the menu, in the order people see it. */
@Component({
  selector: 'studio-menus-page',
  imports: [
    Button,
    Combobox,
    DraftEditor,
    DragList,
    FormField,
    Icon,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './menus-page.html',
  styleUrl: './menus-page.scss',
})
export class MenusPage {
  protected readonly editing = editSections(
    'studio.navigation.manage',
    'navigation',
  );
  protected readonly menu = inject(MenuStore);
  private readonly texts = inject(Texts);
  protected readonly choices = computed(() =>
    this.menu
      .pages()
      .map(({ path = '', label }) => ({ value: `/${path}`, label })),
  );
  protected readonly handleLabel = ({ label }: NavigationItem) =>
    this.texts.text('Move: {label}', { label });

  protected readonly placeText = (
    { label }: NavigationItem,
    place: number,
    count: number,
  ) => this.texts.text('{label}, {place} of {count}', { label, place, count });

  constructor() {
    describePage(() => ({
      title: 'Menu',
      description:
        'What people can go to from everywhere. The most important line comes first: a phone shows only the first few.',
      isPrivate: true,
    }));
  }

  protected iconOf({ icon = '' }: NavigationItem): IconName | undefined {
    return isIconName(icon) ? icon : undefined;
  }

  protected add(address: string, field: Combobox): void {
    if (!address) return;
    this.menu.add(address.slice(1));
    field.value.set('');
  }
}
