import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ContentBlock,
  emptyBlock,
  fromPlainText,
} from '@marketplace/core/editor/util';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { ArticleWords } from '@marketplace/entities/article/model';
import { PageView } from './page-view';

const say = (id: string, text: string): ContentBlock => ({
  id,
  kind: 'text',
  text: fromPlainText(text),
});
const PAGE: ArticleWords = {
  title: 'About us',
  summary: 'Two people and a van.',
  body: [
    { ...emptyBlock('section', 'b1'), name: 'Start' },
    say('b2', 'We began in 1998.'),
    {
      ...emptyBlock('section', 'b3'),
      name: 'Members',
      when: { signedIn: true },
    },
    say('b4', 'Thank you for being with us.'),
  ],
};

describe(PageView, () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ providers: [provideNoLayouts()] }),
  );

  it('shows everybody only what is for them', async () => {
    mount();

    expect(
      await screen.findByRole('heading', { name: 'About us', level: 1 }),
    ).toBeTruthy();
    expect(await screen.findByText('We began in 1998.')).toBeTruthy();
    expect(screen.queryByText(/^Thank you/)).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('shows whoever builds it everything, to press and change', async () => {
    const chosen = mount(true);
    await screen.findByText(/^Thank you/);

    await userEvent.click(
      screen.getByRole('button', { name: 'Edit Members', pressed: false }),
    );

    expect(chosen).toHaveBeenCalledExactlyOnceWith('b3');
    expect(
      screen.getByRole('button', { name: 'Edit Start', pressed: true }),
    ).toBeTruthy();
  });

  function mount(editing = false) {
    const chosen = vi.fn<(section: string) => void>();
    TestBed.createComponent(PageView, {
      bindings: [
        inputBinding('words', () => PAGE),
        inputBinding('editing', () => editing),
        inputBinding('current', () => 'b1'),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});
