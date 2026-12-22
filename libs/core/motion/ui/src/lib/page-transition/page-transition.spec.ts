import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, RouterOutlet, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PageTransition } from './page-transition';

describe(PageTransition, () => {
  it('moves in every page after the first', async () => {
    const { goTo, played } = mountShop();

    await goTo('/search');
    expect(played).not.toHaveBeenCalled();

    await goTo('/listing');
    expect(played).toHaveBeenCalledTimes(1);
  });

  it('stays still when only the filters change', async () => {
    const { goTo, played } = mountShop();

    await goTo('/search');
    await goTo('/listing');
    await goTo('/listing?color=red');

    expect(played).toHaveBeenCalledTimes(1);
  });

  function mountShop() {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', component: Page }])],
    });
    TestBed.createComponent(Shop);
    const played = vi.fn<HTMLElement['animate']>();
    screen.getByRole('main').animate = played;
    return {
      played,
      goTo: (url: string) => TestBed.inject(Router).navigateByUrl(url),
    };
  }
});

@Component({ selector: 'core-page', template: 'A page' })
class Page {}

@Component({
  selector: 'core-shop',
  imports: [PageTransition, RouterOutlet],
  template: `<main corePageTransition="slide"><router-outlet /></main>`,
})
class Shop {}
