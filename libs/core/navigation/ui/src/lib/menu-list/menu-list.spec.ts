import { Component, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import {
  marketMother,
  provideMarket,
} from '@marketplace/core/configuration/testing';
import { MenuList } from './menu-list';

describe(MenuList, () => {
  it("links to the pages, in the market's own words", async () => {
    mountMenu();

    await expect.poll(getLinks).toEqual([
      ['Home', '/cars'],
      ['Suche', '/cars/search'],
      ['Offers', '/cars/offers'],
    ]);
  });

  it('says which page is open', async () => {
    const { navigate } = mountMenu();

    await navigate('/cars/offers/7');
    await expect.poll(getCurrentLinks).toEqual(['Offers']);

    await navigate('/cars');
    await expect.poll(getCurrentLinks).toEqual(['Home']);
  });

  it('says so too when it appears after the page', async () => {
    const { navigate } = setUpMenu();
    await navigate('/cars/offers/7');

    TestBed.createComponent(MenuList, { bindings });

    await expect.poll(getCurrentLinks).toEqual(['Offers']);
  });

  it('opens what belongs to an item, and closes it again', async () => {
    setUpMenu();
    TestBed.createComponent(MenuList, {
      bindings: [
        inputBinding('items', () => [
          {
            label: 'Boats',
            path: 'search',
            children: [{ label: 'Yachts', path: 'search?f.kind=Yacht' }],
          },
        ]),
      ],
    });
    const opener = await screen.findByRole('button', { name: 'More of Boats' });
    const isOpen = () => opener.getAttribute('aria-expanded');

    await userEvent.click(opener);
    await expect.poll(isOpen).toBe('true');
    const link = screen.getByRole('link', { name: 'Yachts' });
    expect(link.getAttribute('href')).toBe('/cars/search?f.kind=Yacht');

    await userEvent.keyboard('{Escape}');
    await expect.poll(isOpen).toBe('false');
  });

  it('leaves the landmark to the frame around it', async () => {
    mountMenu();

    await expect.poll(() => screen.queryByRole('list')).not.toBeNull();
    expect(screen.queryByRole('navigation')).toBeNull();
  });

  function getCurrentLinks() {
    return screen
      .queryAllByRole('link', { current: 'page' })
      .map((link) => link.textContent?.trim());
  }

  function getLinks() {
    return screen
      .queryAllByRole('link')
      .map((link) => [link.textContent?.trim(), link.getAttribute('href')]);
  }

  const bindings = [
    inputBinding('items', () => [
      { label: 'Home', path: '', icon: 'home' },
      { label: 'Search', path: 'search', icon: 'search' },
      { label: 'Offers', path: 'offers', icon: 'no-such-icon' },
    ]),
  ];

  function mountMenu() {
    const menu = setUpMenu();
    TestBed.createComponent(MenuList, { bindings });
    return menu;
  }

  function setUpMenu() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(marketMother.cars()),
        provideRouter([{ path: '**', component: Page }]),
      ],
    });
    return {
      navigate: (url: string) => TestBed.inject(Router).navigateByUrl(url),
    };
  }

  @Component({ template: '' })
  class Page {}
});
