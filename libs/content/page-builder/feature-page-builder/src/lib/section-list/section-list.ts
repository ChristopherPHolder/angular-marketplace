import { Component, computed, inject, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { DragList } from '@marketplace/design-system/drag-list';
import { Icon } from '@marketplace/design-system/icon';
import { PageBuilding } from '@marketplace/content/page-builder/data-access';
import {
  arrangementOf,
  nameOfSection,
} from '@marketplace/content/page-builder/util';

/** Every section of the page, in order: go to one, move, copy or remove it. */
@Component({
  selector: 'content-section-list',
  imports: [Button, DragList, Icon, TextPipe],
  templateUrl: './section-list.html',
  styleUrl: './section-list.scss',
})
export class SectionList {
  protected readonly building = inject(PageBuilding);
  private readonly texts = inject(Texts);
  readonly addWanted = output<void>();

  protected readonly ids = computed(() =>
    this.building.sections().map(({ look }) => look.id),
  );
  protected readonly rows = computed(
    () =>
      new Map(
        this.building.sections().map((section, index) => [
          section.look.id,
          {
            name:
              nameOfSection(section) ||
              this.texts.text('Section {count}', { count: index + 1 }),
            arrangement: arrangementOf(section.look.arrangement).label,
            isLimited: Boolean(section.look.when),
          },
        ]),
      ),
  );

  protected readonly handleLabel = (id: string) =>
    this.texts.text('Move {what}', { what: this.nameOf(id) });
  protected readonly placeText = (id: string, place: number, total: number) =>
    this.texts.text('{what}, {place} of {total}', {
      what: this.nameOf(id),
      place,
      total,
    });

  protected nameOf(id: string): string {
    return this.rows().get(id)?.name ?? '';
  }
}
