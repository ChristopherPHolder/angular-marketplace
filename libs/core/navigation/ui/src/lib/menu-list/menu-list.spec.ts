import { Component, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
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

  it('can be told from other menus', async () => {
    mountMenu();

    await expect
      .poll(() => screen.queryByRole('navigation', { name: 'Main menu' }))
      .not.toBeNull();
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
    inputBinding('label', () => 'Main menu'),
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
