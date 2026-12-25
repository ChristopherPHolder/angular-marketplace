import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Icon } from '@marketplace/design-system/icon';
import { Progress } from '@marketplace/design-system/progress';
import { CHECKLIST } from '../checklist-options';

/** What is there and what is missing, or things to tick off, and how many of them. */
@Component({
  selector: 'blocks-checklist-widget',
  imports: [Checkbox, Icon, Progress, TextPipe, WidgetFrame],
  templateUrl: './checklist-widget.html',
  styleUrl: './checklist-widget.scss',
})
export class ChecklistWidget {
  private readonly widget = injectWidget();
  protected readonly label = this.widget.label;
  protected readonly options = CHECKLIST.read(this.widget.options);

  private readonly ticked = signal<ReadonlySet<string>>(new Set());
  protected readonly things = computed(() =>
    this.options.canTick
      ? this.options.things.map((thing) => ({
          ...thing,
          there: this.ticked().has(thing.name),
        }))
      : this.options.things,
  );
  protected readonly done = computed(
    () => this.things().filter(({ there }) => there).length,
  );

  protected toggle(name: string): void {
    this.ticked.update((ticked) => {
      const next = new Set(ticked);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  }
}
