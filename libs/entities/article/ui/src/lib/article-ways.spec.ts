import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { articleMother } from '@marketplace/entities/article/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ArticleInspector } from './article-inspector/article-inspector';
import { ArticleWays } from './article-ways/article-ways';

describe('ways of looking at articles', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = articleMother.list(3);
    const fixture = TestBed.createComponent(ArticleWays, {
      bindings: [inputBinding('articles', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ArticleInspector, {
      bindings: [
        inputBinding('article', () => articleMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });
});
