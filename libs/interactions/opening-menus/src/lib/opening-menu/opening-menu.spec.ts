import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { OpeningMenusChoice } from '../opening-menus';
import { OpeningMenu } from './opening-menu';

describe(OpeningMenu, () => {
  it('opens and closes with a click', async () => {
    const { user } = await mountMenu('click');

    await user.click(getButton());
    expect(isOpen()).toBe(true);

    await user.click(getButton());
    expect(isOpen()).toBe(false);
  });

  it('stays open while the mouse moves on to the menu', async () => {
    const { user } = await mountMenu('hover');
    await user.hover(getButton());
    await vi.advanceTimersByTimeAsync(150);
    expect(isOpen()).toBe(true);

    await user.hover(getMenu());
    await vi.advanceTimersByTimeAsync(1000);
    expect(isOpen()).toBe(true);

    await user.unhover(getMenu());
    await vi.advanceTimersByTimeAsync(350);
    expect(isOpen()).toBe(false);
  });

  it('does not close under the mouse that just opened it', async () => {
    const { user } = await mountMenu('hover');

    await user.hover(getButton());
    await vi.advanceTimersByTimeAsync(150);
    await user.click(getButton());

    expect(isOpen()).toBe(true);
  });

  it('opens and closes with a finger, which can not hover', async () => {
    const { user } = await mountMenu('hover');

    await user.pointer({ keys: '[TouchA]', target: getButton() });
    expect(isOpen()).toBe(true);

    await user.pointer({ keys: '[TouchA]', target: getButton() });
    expect(isOpen()).toBe(false);
  });

  it('opens when held, without doing what a click does', async () => {
    const { user, clicked } = await mountMenu('press-and-hold');

    await user.pointer({ keys: '[MouseLeft>]', target: getButton() });
    await vi.advanceTimersByTimeAsync(550);
    await user.pointer({ keys: '[/MouseLeft]', target: getButton() });
    expect(isOpen()).toBe(true);
    expect(clicked).not.toHaveBeenCalled();

    await user.click(getButton());
    expect(clicked).toHaveBeenCalledOnce();
  });

  it('works with the keyboard whatever the market chose', async () => {
    const { user } = await mountMenu('press-and-hold');
    await user.tab();

    await user.keyboard('{ArrowDown}');
    expect(isOpen()).toBe(true);

    await user.keyboard('{Tab}{Escape}');
    expect(isOpen()).toBe(false);
    expect(document.activeElement).toBe(getButton());
  });

  const getButton = () => screen.getByRole('button', { name: 'More' });
  const getMenu = () => screen.getByRole('menu');
  const isOpen = () => getButton().ariaExpanded === 'true';

  async function mountMenu(choice: OpeningMenusChoice) {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const clicked = vi.fn();
    TestBed.createComponent(Menu, {
      bindings: [
        inputBinding('choice', () => choice),
        outputBinding('clicked', clicked),
      ],
    });
    await vi.advanceTimersByTimeAsync(50);
    const wait = async (time: number) => {
      // One frame more, so the page shows what changed.
      await vi.advanceTimersByTimeAsync(time + 20);
    };
    return { user: userEvent.setup({ advanceTimers: wait }), clicked };
  }
});

@Component({
  selector: 'interaction-menu',
  imports: [OpeningMenu],
  template: `<button
      type="button"
      [interactionOpeningMenu]="choice()"
      [menu]="menu"
      (click)="clicked.emit()"
    >
      More
    </button>
    <div #menu role="menu"><button type="button">Report</button></div>`,
})
class Menu {
  readonly choice = input.required<OpeningMenusChoice>();
  readonly clicked = output();
}
