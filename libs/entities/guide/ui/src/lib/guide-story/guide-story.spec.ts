import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Guide } from '@marketplace/entities/guide/model';
import { guideMother } from '@marketplace/entities/guide/testing';
import { screen } from '@testing-library/dom';
import { GuideStory } from './guide-story';

const sections = [{ heading: 'The saddle', text: 'As high as your hip.' }];

describe(GuideStory, () => {
  it('reads one section after another', async () => {
    mountStory({ sections, body: undefined });

    expect(
      await screen.findByRole('heading', { name: 'The saddle' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('shows what somebody wrote in the editor instead, if there is any', async () => {
    mountStory({
      sections,
      body: [
        {
          id: '1',
          kind: 'text',
          text: {
            lines: [
              { kind: 'paragraph', text: [{ text: 'Start with the saddle.' }] },
            ],
          },
        },
      ],
    });

    expect(await screen.findByText('Start with the saddle.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText('As high as your hip.')).toBeNull();
  });
});

function mountStory(changes: Partial<Guide>) {
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'orbit' })],
  });
  const guide = guideMother.build(changes);
  TestBed.createComponent(GuideStory, {
    bindings: [inputBinding('guide', () => guide)],
  });
}
