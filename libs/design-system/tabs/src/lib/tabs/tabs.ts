import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  contentChildren,
  input,
  model,
  viewChildren,
} from '@angular/core';
import { TAB_SELECTION, Tab, TabSelection } from '../tab/tab';

/** Content in the same place, one piece at a time. */
@Component({
  selector: 'ds-tabs',
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
  providers: [{ provide: TAB_SELECTION, useExisting: Tabs }],
})
export class Tabs implements TabSelection {
  /** What the tabs are about, for people who can't see them. */
  readonly label = input.required<string>();
  readonly look = input<'underline' | 'pills' | 'boxed'>('underline');
  /** Share the whole width between the tabs. */
  readonly stretch = input(false, { transform: booleanAttribute });

  /** The value of the open tab. The first one while it matches none. */
  readonly selected = model<string>();

  protected readonly tabs = contentChildren(Tab);
  private readonly buttons =
    viewChildren<ElementRef<HTMLButtonElement>>('button');

  readonly selectedTab = computed(() => {
    const enabled = this.tabs().filter((tab) => !tab.disabled());
    return (
      enabled.find((tab) => tab.value() === this.selected()) ?? enabled.at(0)
    );
  });

  protected select(tab: Tab): void {
    this.selected.set(tab.value());
    const button = this.buttons()[this.tabs().indexOf(tab)].nativeElement;
    button.focus();
    button.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  }

  protected onKey(event: KeyboardEvent, tab: Tab): void {
    const enabled = this.tabs().filter((other) => !other.disabled());
    const position = enabled.indexOf(tab);
    const targets: Record<string, number> = {
      ArrowRight: (position + 1) % enabled.length,
      ArrowLeft: position - 1,
      Home: 0,
      End: -1,
    };
    const target = enabled.at(targets[event.key]);
    if (!(event.key in targets) || !target) return;
    event.preventDefault();
    this.select(target);
  }
}
