import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { fakeIntersectionObserver } from '@marketplace/toolkit/testing';
import { screen } from '@testing-library/dom';
import { AppearingChoice } from '../appearing-on-screen';
import { Appearing } from './appearing';

describe(Appearing, () => {
  it('moves once, when it is scrolled to', async () => {
    const { browser, readMoved } = await mountList('fade');
    browser.scrollAway(getList());
    expect(readMoved()).toEqual([]);

    browser.scrollTo(getList());
    browser.scrollAway(getList());
    browser.scrollTo(getList());

    expect(readMoved()).toEqual(['UL']);
  });

  it('leaves alone what people see from the start', async () => {
    const { browser, readMoved } = await mountList('fade');

    browser.scrollTo(getList());

    expect(browser.isWatching(getList())).toBe(false);
    expect(readMoved()).toEqual([]);
  });

  it('leaves alone what somebody scrolled past before the page was ready', async () => {
    const { browser, readMoved } = await mountList('fade');

    browser.scrollPast(getList());
    browser.scrollTo(getList());

    expect(readMoved()).toEqual([]);
  });

  it('moves the children one after another', async () => {
    const { browser, readMoved } = await mountList('one-after-another');
    browser.scrollAway(getList());

    browser.scrollTo(getList());

    expect(readMoved()).toEqual(['LI first', 'LI later']);
  });

  it('moves nothing when the market wants that', async () => {
    const { browser, readMoved } = await mountList('nothing');
    browser.scrollAway(getList());

    browser.scrollTo(getList());

    expect(browser.isWatching(getList())).toBe(false);
    expect(readMoved()).toEqual([]);
  });

  const getList = () => screen.getByRole('list');

  async function mountList(choice: AppearingChoice) {
    const browser = fakeIntersectionObserver();
    // jsdom can't animate, so this keeps what it was asked to play.
    const moved: string[] = [];
    const { animate } = Element.prototype;
    Element.prototype.animate = function (_, options) {
      const { delay } = options as KeyframeAnimationOptions;
      const order = this.tagName === 'LI' ? (delay ? ' later' : ' first') : '';
      moved.push(this.tagName + order);
      return {} as Animation;
    };
    onTestFinished(() => {
      browser.restore();
      Element.prototype.animate = animate;
    });
    TestBed.inject(MarketStore).use(
      mergeConfiguration({ interactions: { 'appearing-on-screen': choice } }),
    );
    TestBed.createComponent(List);
    await expect.poll(() => browser.isWatching(getList())).toBe(true);
    return { browser, readMoved: () => moved };
  }
});

@Component({
  selector: 'interaction-list',
  imports: [Appearing],
  template: `<ul interactionAppearing>
    <li>Oak table</li>
    <li>Lamp</li>
  </ul>`,
})
class List {}
