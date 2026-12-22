import {
  afterRenderEffect,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  linkedSignal,
  model,
  output,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Modal } from '@marketplace/design-system/dialog';
import { matchesSearch } from '@marketplace/toolkit/text';

export interface MenuCommand {
  readonly id: string;
  readonly label: string;
  /** Commands of a group stand together under its name. */
  readonly group?: string;
  /** Other words to find it by. */
  readonly keywords?: string;
  /** Shown beside it, such as "G then H". */
  readonly shortcut?: string;
}

/** Everything one can do, a few letters away. For people who know what they want. */
@Component({
  selector: 'ds-command-menu',
  imports: [Modal],
  templateUrl: './command-menu.html',
  styleUrl: './command-menu.scss',
  host: { '(document:keydown)': 'listen($event)' },
})
export class CommandMenu {
  readonly open = model(false);
  readonly commands = input.required<readonly MenuCommand[]>();
  readonly label = input.required<string>();
  readonly closeLabel = input.required<string>();
  /** Shown in place of the commands when none of them match. */
  readonly emptyLabel = input.required<string>();
  readonly placeholder = input('');
  /** Opens it together with Ctrl or ⌘. Empty turns that off. */
  readonly hotkey = input('k');
  readonly chosen = output<MenuCommand>();

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly listId = inject(UniqueIds).next('ds-command-menu');
  /** Starts empty every time. */
  protected readonly search = linkedSignal({
    source: this.open,
    computation: () => '',
  });

  protected readonly groups = computed(() => {
    const search = this.search();
    const groups = new Map<string, MenuCommand[]>();
    for (const command of this.commands()) {
      const { label, group = '', keywords = '' } = command;
      if (!matchesSearch(`${label} ${group} ${keywords}`, search)) continue;
      groups.set(group, [...(groups.get(group) ?? []), command]);
    }
    return [...groups].map(([name, commands]) => ({ name, commands }));
  });
  private readonly matches = computed(() =>
    this.groups().flatMap(({ commands }) => commands),
  );
  /** Which command Enter would run. Focus itself stays in the field. */
  protected readonly active = linkedSignal(() => this.matches()[0]?.id);

  constructor() {
    afterRenderEffect(() => {
      if (!this.open()) return;
      this.host
        .querySelector(`[id="${this.listId}-${this.active()}"]`)
        ?.scrollIntoView?.({ block: 'nearest' });
    });
  }

  protected listen(event: KeyboardEvent): void {
    const pressed =
      (event.ctrlKey || event.metaKey) &&
      !event.shiftKey &&
      !event.altKey &&
      event.key.toLowerCase() === this.hotkey().toLowerCase();
    if (!this.hotkey() || !pressed) return;
    event.preventDefault();
    this.open.set(!this.open());
  }

  protected press(event: KeyboardEvent): void {
    const { length } = this.matches();
    const current = this.matches().findIndex(({ id }) => id === this.active());
    const to = {
      ArrowDown: (current + 1) % length,
      ArrowUp: (current - 1 + length) % length,
      PageUp: 0,
      PageDown: length - 1,
    }[event.key];
    if (to !== undefined) {
      event.preventDefault();
      this.active.set(this.matches()[to]?.id);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.run(this.matches()[current]);
    }
  }

  protected run(command: MenuCommand | undefined): void {
    if (!command) return;
    this.open.set(false);
    this.chosen.emit(command);
  }
}
