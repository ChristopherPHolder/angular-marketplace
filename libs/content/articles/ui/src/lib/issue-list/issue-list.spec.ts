import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ArticleIssue } from '@marketplace/content/articles/util';
import { IssueList } from './issue-list';

const TITLE: ArticleIssue = {
  id: 'title',
  weight: 'must',
  about: 'words',
  message: 'It needs a title',
};
const LONG: ArticleIssue = {
  id: 'long:b2',
  weight: 'should',
  about: 'words',
  message: 'One paragraph with {count} words. Split it',
  values: { count: 130 },
  block: 'b2',
};

describe(IssueList, () => {
  it('says first what has to be done', async () => {
    showIssues([LONG, TITLE]);

    const headings = await screen.findAllByRole('heading');

    expect(headings.map(({ textContent }) => textContent)).toEqual([
      'Before it goes online',
      'Would make it better',
    ]);
  });

  it('leads to the block that something is wrong with', async () => {
    const { opened } = showIssues([LONG]);

    await userEvent.click(
      await screen.findByRole('button', { name: /130 words/ }),
    );

    expect(opened).toEqual(['b2']);
  });

  it('is happy when there is nothing left', async () => {
    showIssues([]);

    expect(
      await screen.findByText('Nothing left to do. Well written!'),
    ).toBeTruthy();
  });

  function showIssues(issues: readonly ArticleIssue[]) {
    const opened: string[] = [];
    TestBed.createComponent(IssueList, {
      bindings: [
        inputBinding('issues', () => issues),
        inputBinding('length', () => ({ words: 240, minutes: 1 })),
        outputBinding<string>('opened', (block) => opened.push(block)),
      ],
    });
    return { opened };
  }
});
