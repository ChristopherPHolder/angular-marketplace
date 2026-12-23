import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { documentMother } from '@marketplace/entities/document/testing';
import { screen } from '@testing-library/dom';
import { DocumentCard } from './document-card/document-card';
import { DocumentHighlight } from './document-highlight/document-highlight';
import { DocumentLabel } from './document-label/document-label';
import { DocumentRow } from './document-row/document-row';
import { DocumentTile } from './document-tile/document-tile';
import { provideRouter } from '@angular/router';

describe('the views of a document', () => {
  it('shows a card with a link to it', async () => {
    mount(DocumentCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', DocumentRow],
    ['tile', DocumentTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(DocumentLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const document = documentMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },

    updatedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('document', () => document)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
