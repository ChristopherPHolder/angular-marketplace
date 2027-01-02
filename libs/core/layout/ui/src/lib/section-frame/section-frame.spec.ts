import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { SectionLook } from '@marketplace/core/configuration/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { SectionFrame } from './section-frame';

describe(SectionFrame, () => {
  it('is a region with the name of its title', () => {
    mountFrame({ badge: 'New', title: 'The latest boats', text: 'Every day' });

    expect(
      screen.getByRole('region', { name: 'The latest boats' }).textContent,
    ).toContain('New');
    expect(screen.getByRole('heading', { level: 2 })).toBeTruthy();
  });

  it('gives some words of the title another color, and stays one title', () => {
    mountFrame({ title: 'Ask us with pleasure!', mark: 'with pleasure' });

    expect(
      screen.getByRole('heading', { name: 'Ask us with pleasure!' }),
    ).toBeTruthy();
    expect(document.querySelector('mark')?.textContent).toBe('with pleasure');
  });

  it('names the whole page at the top of it', () => {
    mountFrame({ at: 'top', title: 'Blog' });

    expect(
      screen.getByRole('heading', { level: 1, name: 'Blog' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('is no region without a title', () => {
    mountFrame({ ground: 'soft' });

    expect(screen.queryByRole('region')).toBeNull();
  });

  it('leads to where there is more', async () => {
    mountFrame({ link: { label: 'See all', path: 'search/results' } });

    await expect
      .poll(() => screen.getByRole('link').getAttribute('href'))
      .toBe('/cars/search/results');
  });

  it.each(['https://example.com/a.jpg', '//example.com/a.jpg'])(
    'shows no picture from somebody else: %s',
    (picture) => {
      mountFrame({ ground: 'picture', picture });

      expect(document.querySelector('img')).toBeNull();
    },
  );

  function mountFrame(look: SectionLook) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        provideMarket({ market: 'cars' }),
      ],
    });
    TestBed.createComponent(SectionFrame, {
      bindings: [inputBinding('look', () => look)],
    });
    TestBed.tick();
  }
});
