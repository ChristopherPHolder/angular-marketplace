import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideMarkdownsFakes } from '@marketplace/planning/markdowns/testing';
import { ApproveAMarkdownPage } from '../approve-a-markdown-page/approve-a-markdown-page';

describe(ApproveAMarkdownPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Markdown plan name': 'Harbour',
      'Goes live': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve it' }),
    );

    expect(
      await screen.findByText('The new prices go live on the date.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'planning/markdowns/approve-a-markdown' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve it' }),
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
      'Markdown plan name': 'Harbour',
      'Goes live': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve it' }),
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
        provideMarkdownsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ApproveAMarkdownPage);
    return api;
  }
});
