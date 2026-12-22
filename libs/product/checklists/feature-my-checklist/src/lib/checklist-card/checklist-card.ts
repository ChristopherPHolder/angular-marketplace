import { Component, computed, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Link } from '@marketplace/design-system/link';
import { Progress } from '@marketplace/design-system/progress';
import { Checklist, Task } from '@marketplace/product/checklists/data-access';

/** The list for one listing: to tick, to add to and to throw away. */
@Component({
  selector: 'product-checklist-card',
  imports: [
    Button,
    Checkbox,
    Icon,
    Input,
    Link,
    MarketLink,
    Progress,
    TextPipe,
  ],
  templateUrl: './checklist-card.html',
  styleUrl: './checklist-card.scss',
})
export class ChecklistCard {
  readonly checklist = input.required<Checklist>();
  readonly hidesDone = input(false);
  readonly changed = output<Checklist>();
  readonly dropped = output<void>();

  protected readonly draft = signal('');
  protected readonly done = computed(
    () => this.checklist().tasks.filter(({ isDone }) => isDone).length,
  );
  protected readonly shown = computed(() =>
    this.checklist().tasks.filter(
      ({ isDone }) => !(isDone && this.hidesDone()),
    ),
  );

  protected tick(name: string, isDone: boolean): void {
    this.change((tasks) =>
      tasks.map((task) => (task.name === name ? { ...task, isDone } : task)),
    );
  }

  /** Twice the same would be ticked twice at once. */
  protected add(event: Event): void {
    event.preventDefault();
    const name = this.draft().trim();
    if (name && !this.checklist().tasks.some((task) => task.name === name)) {
      this.change((tasks) => [...tasks, { name, isDone: false, isOwn: true }]);
    }
    this.draft.set('');
  }

  protected remove(name: string): void {
    this.change((tasks) => tasks.filter((task) => task.name !== name));
  }

  private change(next: (tasks: readonly Task[]) => readonly Task[]): void {
    const checklist = this.checklist();
    this.changed.emit({ ...checklist, tasks: next(checklist.tasks) });
  }
}
