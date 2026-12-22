import {
  Component,
  inputBinding,
  input,
  outputBinding,
  output,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Opening, OpeningChoice, choiceFor, openingOf } from './opening';
import { OpeningDirective } from './opening-directive';

describe(openingOf, () => {
  const plain = {
    button: 0,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    altKey: false,
  };

  it('follows the market for a plain click', () => {
    expect(openingOf('side-panel', plain)).toBe('side-panel');
    expect(openingOf('go-to-the-page', plain)).toBe('navigate');
  });

  it.each([{ ctrlKey: true }, { metaKey: true }, { button: 1 }])(
    'leaves a click with %o to the browser',
    (keys) => {
      expect(openingOf('side-panel', { ...plain, ...keys })).toBe('new-tab');
    },
  );
});

describe(choiceFor, () => {
  it('goes to the page instead of a side panel on a phone', () => {
    expect(choiceFor('phone', 'side-panel')).toBe('go-to-the-page');
    expect(choiceFor('phone', 'quick-view')).toBe('quick-view');
    expect(choiceFor('desktop', 'side-panel')).toBe('side-panel');
  });
});

describe(OpeningDirective, () => {
  it('opens the way the market chose, without leaving the page', async () => {
    const { opened, clicked } = mountCard('');
    TestBed.inject(MarketStore).use(
      mergeConfiguration({
        interactions: { 'opening-a-listing': 'quick-view' },
      }),
    );

    await userEvent.click(getLink());

    expect(opened.mock.calls).toEqual([['quick-view']]);
    expect(clicked().defaultPrevented).toBe(true);
  });

  it('lets the browser open a new tab', async () => {
    const { opened, clicked } = mountCard('side-panel');

    const user = userEvent.setup();
    await user.keyboard('{Control>}');
    await user.click(getLink());

    expect(clicked().ctrlKey).toBe(true);
    expect(clicked().defaultPrevented).toBe(false);
    expect(opened).not.toHaveBeenCalled();
  });

  it('says beforehand what the link does', async () => {
    const { choice } = mountCard('side-panel');
    await expect.poll(() => getLink().ariaHasPopup).toBe('dialog');

    choice.set('expand-in-place');
    await expect
      .poll(() => getLink().getAttribute('aria-expanded'))
      .toBe('false');

    choice.set('new-tab');
    await expect.poll(() => getLink().getAttribute('target')).toBe('_blank');
    expect(getLink().getAttribute('rel')).toBe('noopener');
  });

  const getLink = () => screen.getByRole('link', { name: 'Oak table' });

  function mountCard(initial: OpeningChoice | '') {
    const choice = signal<OpeningChoice | ''>(initial);
    const opened = vi.fn<(opening: Opening) => void>();
    TestBed.createComponent(Card, {
      bindings: [
        inputBinding('choice', choice),
        outputBinding('opened', opened),
      ],
    });

    let last: MouseEvent;
    const remember = (event: MouseEvent) => (last = event);
    document.addEventListener('click', remember);
    onTestFinished(() => document.removeEventListener('click', remember));
    return { choice, opened, clicked: () => last };
  }
});

@Component({
  selector: 'interaction-card',
  imports: [OpeningDirective],
  template: `<a
    href="#oak-table"
    [interactionOpening]="choice()"
    (opened)="opened.emit($event)"
    >Oak table</a
  >`,
})
class Card {
  readonly choice = input<OpeningChoice | ''>('');
  readonly opened = output<Opening>();
}
