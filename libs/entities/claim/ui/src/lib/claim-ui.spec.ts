import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { claimMother } from '@marketplace/entities/claim/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ClaimCard } from './claim-card/claim-card';
import { ClaimHeader } from './claim-header/claim-header';
import { ClaimHoverCard } from './claim-hover-card/claim-hover-card';
import { ClaimLabel } from './claim-label/claim-label';
import { ClaimPicker } from './claim-picker/claim-picker';
import { ClaimRow } from './claim-row/claim-row';
import { ClaimSkeleton } from './claim-skeleton/claim-skeleton';
import { ClaimSummary } from './claim-summary/claim-summary';
import { ClaimTile } from './claim-tile/claim-tile';

import { provideRouter } from '@angular/router';

describe('the views of a claim', () => {
  it('shows a card with a link to it', async () => {
    mount(ClaimCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Open').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ClaimRow],
    ['tile', ClaimTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(ClaimHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(ClaimLabel);

    expect(await screen.findByText('Open')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(ClaimSummary);

    expect((await screen.findAllByText('Opened')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(ClaimHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const claims = [
      claimMother.build({ id: 'demo:1', subject: 'Comet', status: 'open' }),
      claimMother.build({ id: 'demo:2', subject: 'Zephyr', status: 'open' }),
    ];
    TestBed.createComponent(ClaimPicker, {
      bindings: [
        inputBinding('claims', () => claims),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(ClaimSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading claims');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const claim = claimMother.build({
    ...{ id: 'demo:1', subject: 'Comet', status: 'open' },

    amount: { amount: 120, currency: 'EUR' },
    openedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('claim', () => claim)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
