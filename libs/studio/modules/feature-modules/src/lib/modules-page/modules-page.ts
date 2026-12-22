import { Component, computed, inject, signal } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { SearchField } from '@marketplace/design-system/search-field';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { ModulesStore } from '@marketplace/studio/modules/data-access';
import { ModuleRow } from '@marketplace/studio/modules/ui';
import { groupBy } from '@marketplace/toolkit/collections';

/** Every part of the business, and a switch for each. */
@Component({
  selector: 'studio-modules-page',
  imports: [
    DraftEditor,
    ModuleRow,
    PageHeading,
    PageLayout,
    SearchField,
    Slot,
    TextPipe,
  ],
  templateUrl: './modules-page.html',
  styleUrl: './modules-page.scss',
})
export class ModulesPage {
  protected readonly editing = editSections('studio.modules.manage', 'modules');
  protected readonly store = inject(ModulesStore);
  protected readonly wanted = signal('');
  protected readonly groups = computed(() => {
    const words = this.wanted().toLowerCase().split(/\s+/).filter(Boolean);
    const found = (this.store.modules() ?? []).filter(({ block }) => {
      const about = `${block.area} ${block.label} ${block.about}`.toLowerCase();
      return words.every((word) => about.includes(word));
    });
    return [...groupBy(found, ({ block }) => block.area)].map(
      ([area, modules]) => ({
        area,
        label: toWords(area),
        on: modules.filter(({ isOn }) => isOn).length,
        modules: modules.map((module) => ({
          ...module,
          neededBy: module.neededBy.map(({ label }) => label),
        })),
      }),
    );
  });

  constructor() {
    describePage(() => ({
      title: 'Modules',
      description:
        'Switch parts of the business on and off. Nothing gets lost: what is off waits until you need it.',
      isPrivate: true,
    }));
  }
}
