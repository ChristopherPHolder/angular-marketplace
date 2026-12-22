import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { apiRequestMother } from '@marketplace/entities/api-request/testing';
import { screen } from '@testing-library/dom';
import { ApiRequestCard } from './api-request-card/api-request-card';
import { ApiRequestLabel } from './api-request-label/api-request-label';
import { ApiRequestRow } from './api-request-row/api-request-row';
import { ApiRequestSkeleton } from './api-request-skeleton/api-request-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a request', () => {
  it('shows a card with a link to it', async () => {
    mount(ApiRequestCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
  });

  it.each<[string, Type<unknown>]>([['row', ApiRequestRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect(
        (await screen.findAllByText('Comet Eastmere')).length,
      ).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says what it is in a line of text', async () => {
    mount(ApiRequestLabel, 'somewhere');

    expect(await screen.findByText('Comet Eastmere')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(ApiRequestSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading requests');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const apiRequest = apiRequestMother.build({
    ...{ id: 'demo:1', method: 'Comet', path: 'Eastmere' },

    at: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('apiRequest', () => apiRequest)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
