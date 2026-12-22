import { Component, input, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  fakeIntersectionObserver,
  fakeMediaQueries,
} from '@marketplace/toolkit/testing';
import { screen } from '@testing-library/dom';
import { AppearingChoice, delayOf } from './appearing';
import { AppearingDirective } from './appearing-directive';

describe(delayOf, () => {
  it('does not let anyone wait for the end of a long list', () => {
    expect(delayOf('one-after-another', 2)).toBe(140);
    expect(delayOf('one-after-another', 50)).toBe(560);
    expect(delayOf('fade', 2)).toBe(0);
  });
});

describe(AppearingDirective, () => {
  it('moves once, when it is scrolled to', async () => {
    const { browser, readPlayed } = await mountList('fade');
    browser.scrollAway(getList());
    expect(readPlayed()).toEqual([]);

    browser.scrollTo(getList());
    browser.scrollAway(getList());
    browser.scrollTo(getList());

    expect(readPlayed()).toEqual([{ element: 'UL', delay: 0 }]);
  });

  it('leaves alone what people see from the start', async () => {
    const { browser, readPlayed } = await mountList('fade');

    browser.scrollTo(getList());

    expect(browser.isWatching(getList())).toBe(false);
    expect(readPlayed()).toEqual([]);
  });

  it('moves the children one after another', async () => {
    const { browser, readPlayed } = await mountList('one-after-another');
    browser.scrollAway(getList());

    browser.scrollTo(getList());

    expect(readPlayed()).toEqual([
      { element: 'LI', delay: 0 },
      { element: 'LI', delay: 70 },
    ]);
  });

  it('does not even watch for people who want less movement', async () => {
    onTestFinished(fakeMediaQueries('(prefers-reduced-motion: reduce)'));
    const browser = setUpBrowser().browser;
    TestBed.createComponent(List, {
      bindings: [inputBinding('choice', () => 'slide')],
    });

    await screen.findByText('2 listings');

    expect(browser.isWatching(getList())).toBe(false);
  });

  const getList = () => screen.getByRole('list');

  /** jsdom neither scrolls nor animates, so this keeps what it was asked to play. */
  function setUpBrowser() {
    const browser = fakeIntersectionObserver();
    const played: { element: string; delay?: number }[] = [];
    const { animate } = Element.prototype;
    Element.prototype.animate = function (_, options) {
      const { delay } = options as KeyframeAnimationOptions;
      played.push({ element: this.tagName, delay });
      return {} as Animation;
    };
    onTestFinished(() => {
      browser.restore();
      Element.prototype.animate = animate;
    });
    return { browser, readPlayed: () => played };
  }

  async function mountList(choice: AppearingChoice) {
    const { browser, readPlayed } = setUpBrowser();
    TestBed.createComponent(List, {
      bindings: [inputBinding('choice', () => choice)],
    });
    await expect.poll(() => browser.isWatching(getList())).toBe(true);
    return { browser, readPlayed };
  }
});

@Component({
  selector: 'interaction-list',
  imports: [AppearingDirective],
  template: `<p>{{ 1 + 1 }} listings</p>
    <ul [interactionAppearing]="choice()">
      <li>Oak table</li>
      <li>Lamp</li>
    </ul>`,
})
class List {
  readonly choice = input.required<AppearingChoice>();
}
