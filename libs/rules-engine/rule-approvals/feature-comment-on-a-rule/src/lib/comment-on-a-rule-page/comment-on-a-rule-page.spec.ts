import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRuleApprovalsFakes } from '@marketplace/rules-engine/rule-approvals/testing';
import { CommentOnARulePage } from '../comment-on-a-rule-page/comment-on-a-rule-page';

describe(CommentOnARulePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Rule: 'Harbour',
      'Your comment': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Post the comment' }),
    );

    expect(
      await screen.findByText('Your comment is attached to the rule.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'rules-engine/rule-approvals/comment-on-a-rule' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Post the comment' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      Rule: 'Harbour',
      'Your comment': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Post the comment' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideRuleApprovalsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CommentOnARulePage);
    return api;
  }
});
