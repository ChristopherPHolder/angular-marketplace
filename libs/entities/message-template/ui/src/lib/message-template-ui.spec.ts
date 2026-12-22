import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { messageTemplateMother } from '@marketplace/entities/message-template/testing';
import { screen } from '@testing-library/dom';
import { MessageTemplateCard } from './message-template-card/message-template-card';
import { MessageTemplateLabel } from './message-template-label/message-template-label';
import { MessageTemplateRow } from './message-template-row/message-template-row';
import { MessageTemplateSkeleton } from './message-template-skeleton/message-template-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a message', () => {
  it('shows a card with a link to it', async () => {
    mount(MessageTemplateCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', MessageTemplateRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(MessageTemplateLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(MessageTemplateSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading messages');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const messageTemplate = messageTemplateMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    updatedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('messageTemplate', () => messageTemplate),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
