import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { fakeIntersectionObserver } from '@marketplace/toolkit/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PageSection } from '../page-section/page-section';
import { PageSections } from './page-sections';

describe(PageSections, () => {
  it('leads to every section and keeps what is in the address', async () => {
    await mountPage('/?tab=all');

    const links = within(await findRow()).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual([
      'Dates',
      'Messages',
      'History',
    ]);
    await expect
      .poll(() => links.map((link) => link.getAttribute('href')))
      .toEqual(['/?tab=all#dates', '/?tab=all#messages', '/?tab=all#history']);
    expect(getSection('Messages').id).toBe('messages');
  });

  it('has no row for two sections', async () => {
    const { hasHistory } = await mountPage();
    await findRow();

    hasHistory.set(false);

    await expect.poll(() => screen.queryByRole('navigation')).toBeNull();
    expect(getSection('Dates')).toBeInstanceOf(HTMLElement);
  });

  it('marks the section people read', async () => {
    const { browser } = await mountPage();
    await expect.poll(readCurrent).toEqual(['Dates']);
    await expect
      .poll(() => browser.isWatching(getSection('Messages')))
      .toBe(true);

    browser.scrollTo(getSection('Messages'));
    await expect.poll(readCurrent).toEqual(['Messages']);

    browser.scrollTo(getSection('History'));
    await expect.poll(readCurrent).toEqual(['History']);

    browser.scrollAway(getSection('History'));
    await expect.poll(readCurrent).toEqual(['Messages']);
  });

  it('scrolls to a section again when somebody asks twice', async () => {
    await mountPage();
    const scrolled = vi.fn();
    const history = await screen.findByRole('region', { name: 'History' });
    history.scrollIntoView = scrolled;
    const link = within(await findRow()).getByRole('link', { name: 'History' });

    await userEvent.click(link);
    await userEvent.click(link);

    expect(scrolled).toHaveBeenCalledTimes(2);
    await expect.poll(() => TestBed.inject(Router).url).toBe('/#history');
  });

  const findRow = () =>
    screen.findByRole('navigation', { name: 'On this page' });
  const getSection = (name: string) => screen.getByRole('region', { name });
  const readCurrent = () =>
    screen
      .getAllByRole('link', { current: 'location' })
      .map((link) => link.textContent);

  async function mountPage(address = '/') {
    const browser = fakeIntersectionObserver();
    onTestFinished(() => browser.restore());
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', children: [] }])],
    });
    await TestBed.inject(Router).navigateByUrl(address);
    const { componentInstance } = TestBed.createComponent(OfferPage);
    return { browser, hasHistory: componentInstance.hasHistory };
  }
});

@Component({
  selector: 'core-offer-page',
  imports: [PageSection, PageSections],
  template: `<core-page-sections>
    <core-page-section heading="Dates" name="dates"
      >Until Friday</core-page-section
    >
    <core-page-section heading="Messages" name="messages"
      >Hello</core-page-section
    >
    @if (hasHistory()) {
      <core-page-section heading="History" name="history"
        >Made</core-page-section
      >
    }
  </core-page-sections>`,
})
class OfferPage {
  readonly hasHistory = signal(true);
}
