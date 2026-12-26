import { Component, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { SectionMenu } from './section-menu';

describe(SectionMenu, () => {
  it('shows the pages of the place somebody is at, and of no other', async () => {
    const { navigate } = mountMenu();

    await navigate('/cars/studio/texts/translations?language=de');

    await expect
      .poll(() =>
        screen
          .queryAllByRole('link', { current: 'page' })
          .map(({ textContent }) => textContent?.trim()),
      )
      .toEqual(['Translations']);
    const texts = screen.getByRole('link', { name: 'Texts' }).closest('li');
    expect(
      within(texts as HTMLElement)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href')),
    ).toEqual([
      '/cars/studio/texts',
      '/cars/studio/texts',
      '/cars/studio/texts/translations',
    ]);
  });

  it('puts places under the heading of their group', () => {
    mountMenu();

    expect(
      screen
        .getAllByRole('heading')
        .map(({ textContent }) => textContent?.trim()),
    ).toEqual(['Look', 'Words']);
  });

  it('says where somebody is on a phone, and closes once they went on', async () => {
    const { current, navigate } = mountMenu();
    const button = screen.getByRole('button', { name: 'Texts' });

    await userEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');

    await navigate('/cars/studio/themes');
    current.set('studio/themes');
    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('false');
    expect(button.textContent).toContain('Themes');
  });

  it('shows one group at a time when it folds, first the one somebody is in', async () => {
    mountMenu({ folds: true });
    const [look, words] = ['Look', 'Words'].map((name) =>
      screen.getByRole('button', { name }),
    );
    expect(look.getAttribute('aria-expanded')).toBe('false');
    expect(words.getAttribute('aria-expanded')).toBe('true');

    await userEvent.click(look);

    await expect.poll(() => look.getAttribute('aria-expanded')).toBe('true');
    expect(words.getAttribute('aria-expanded')).toBe('false');
  });

  function mountMenu({ folds = false } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'cars' }),
        provideRouter([{ path: '**', component: AnyPage }]),
      ],
    });
    const current = signal('studio/texts');
    TestBed.createComponent(SectionMenu, {
      bindings: [
        inputBinding('current', current),
        inputBinding('folds', () => folds),
        inputBinding('sections', () => [
          {
            label: 'Look',
            places: [{ label: 'Themes', path: 'studio/themes' }],
          },
          {
            label: 'Words',
            places: [{ label: 'Texts', path: 'studio/texts' }],
          },
        ]),
        inputBinding('pages', () => [
          { label: 'All texts', path: 'studio/texts' },
          { label: 'Translations', path: 'studio/texts/translations' },
        ]),
      ],
    });
    TestBed.tick();
    const router = TestBed.inject(Router);
    return { current, navigate: (url: string) => router.navigateByUrl(url) };
  }

  @Component({ template: '' })
  class AnyPage {}
});
