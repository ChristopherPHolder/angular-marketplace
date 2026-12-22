import { Component, input, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ScrollingChoice } from './scrolling';
import { ScrollingHeader } from './scrolling-header/scrolling-header';
import { ScrollingSection } from './scrolling-section/scrolling-section';

describe(ScrollingHeader, () => {
  it('hides on the way down and is back on the way up', async () => {
    await mountPage('hide-header-on-the-way-down');

    scrollTo(400);
    await expect.poll(getHeader).toBe('hidden');
    expect(screen.getByRole('banner').style.translate).toBe('0 -100%');

    // A trembling finger isn't a change of direction.
    scrollTo(397);
    scrollTo(420);
    expect(getHeader()).toBe('hidden');

    scrollTo(350);
    await expect.poll(getHeader).toBe('full');
  });

  it('stays for somebody who uses it with the keyboard', async () => {
    await mountPage('hide-header-on-the-way-down');
    scrollTo(400);
    await expect.poll(getHeader).toBe('hidden');

    await userEvent.tab();

    await expect.poll(getHeader).toBe('full');
  });

  it('shrinks until the page is back at the top', async () => {
    await mountPage('shrinking-header');

    scrollTo(400);
    await expect.poll(getHeader).toBe('small');

    scrollTo(0);
    await expect.poll(getHeader).toBe('full');
  });
});

describe(ScrollingSection, () => {
  it('lets the page snap for as long as there are sections', async () => {
    const page = await mountPage('snap');
    const readPage = () =>
      document.documentElement.style.getPropertyValue('scroll-snap-type');
    await expect.poll(readPage).toBe('y proximity');

    page.destroy();

    expect(readPage()).toBe('');
  });

  it('pins a section, unless it is higher than the screen', async () => {
    await mountPage('pinned-sections');
    const section = screen.getByRole('region');
    await expect.poll(() => section.style.position).toBe('sticky');

    Object.defineProperty(section, 'offsetHeight', { value: 5000 });
    window.dispatchEvent(new Event('resize'));

    await expect.poll(() => section.style.position).toBe('');
  });
});

const getHeader = () => screen.getByRole('banner').dataset['header'];

/** jsdom doesn't scroll, so this says where we are. */
function scrollTo(position: number) {
  Object.defineProperty(window, 'scrollY', {
    value: position,
    configurable: true,
  });
  window.dispatchEvent(new Event('scroll'));
}

async function mountPage(choice: ScrollingChoice) {
  scrollTo(0);
  const page = TestBed.createComponent(Page, {
    bindings: [inputBinding('choice', () => choice)],
  });
  await screen.findByText('Page is ready');
  return page;
}

@Component({
  selector: 'interaction-page',
  imports: [ScrollingHeader, ScrollingSection],
  template: `<header [interactionScrollingHeader]="choice()">
      <a href="#bag">Bag</a>
    </header>
    <section aria-label="Offers" [interactionScrollingSection]="choice()">
      Page is {{ 'ready' }}
    </section>`,
})
class Page {
  readonly choice = input.required<ScrollingChoice>();
}
