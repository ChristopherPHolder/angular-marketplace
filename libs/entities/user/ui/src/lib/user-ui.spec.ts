import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { userMother } from '@marketplace/entities/user/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UserCard } from './user-card/user-card';
import { UserHeader } from './user-header/user-header';
import { UserHoverCard } from './user-hover-card/user-hover-card';
import { UserLabel } from './user-label/user-label';
import { UserPicker } from './user-picker/user-picker';
import { UserRow } from './user-row/user-row';
import { UserSkeleton } from './user-skeleton/user-skeleton';
import { UserSummary } from './user-summary/user-summary';
import { UserTile } from './user-tile/user-tile';

import { provideRouter } from '@angular/router';

describe('the views of a person', () => {
  it('shows a card with a link to it', async () => {
    mount(UserCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Active').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', UserRow],
    ['tile', UserTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(UserHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(UserLabel);

    expect(await screen.findByText('Active')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(UserSummary);

    expect((await screen.findAllByText('Member since')).length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(UserHoverCard);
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
    const users = [
      userMother.build({ id: 'demo:1', name: 'Comet', status: 'active' }),
      userMother.build({ id: 'demo:2', name: 'Zephyr', status: 'active' }),
    ];
    TestBed.createComponent(UserPicker, {
      bindings: [
        inputBinding('users', () => users),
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
    TestBed.createComponent(UserSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading people');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const user = userMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'active' },

    joinedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('user', () => user)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
