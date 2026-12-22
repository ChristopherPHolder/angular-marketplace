import { Component, input, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ScrollingChoice, choiceFor, headerAfter } from './scrolling';
import { ScrollingHeader } from './scrolling-header';
import { SectionScrolling } from './section-scrolling';

describe(headerAfter, () => {
  it('waits for a real movement', () => {
    const choice = 'hide-header-on-the-way-down';

    expect(headerAfter(choice, 500, 503)).toBeUndefined();
    expect(headerAfter(choice, 500, 520)).toBe('hidden');
    expect(headerAfter(choice, 500, 480)).toBe('full');
  });
});

describe(choiceFor, () => {
  it('pins nothing on a phone', () => {
    expect(choiceFor('phone', 'pinned-sections')).toBe('normal');
    expect(choiceFor('phone', 'shrinking-header')).toBe('shrinking-header');
  });
});

describe(ScrollingHeader, () => {
  it('hides on the way down and is back on the way up', async () => {
    await mountPage('hide-header-on-the-way-down');

    scrollTo(400);
    await expect.poll(getHeader).toBe('hidden');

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

describe(SectionScrolling, () => {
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
  TestBed.createComponent(Page, {
    bindings: [inputBinding('choice', () => choice)],
  });
  await screen.findByText('Page is ready');
}

@Component({
  selector: 'interaction-page',
  imports: [ScrollingHeader, SectionScrolling],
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
