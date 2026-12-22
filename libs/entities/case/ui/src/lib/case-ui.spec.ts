import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { caseMother } from '@marketplace/entities/case/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CaseCard } from './case-card/case-card';
import { CaseHeader } from './case-header/case-header';
import { CaseHoverCard } from './case-hover-card/case-hover-card';
import { CaseLabel } from './case-label/case-label';
import { CasePicker } from './case-picker/case-picker';
import { CaseRow } from './case-row/case-row';
import { CaseSkeleton } from './case-skeleton/case-skeleton';
import { CaseSummary } from './case-summary/case-summary';
import { CaseTile } from './case-tile/case-tile';

import { provideRouter } from '@angular/router';

describe('the views of a case', () => {
  it('shows a card with a link to it', async () => {
    mount(CaseCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('New').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', CaseRow],
    ['tile', CaseTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(CaseHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(CaseLabel);

    expect(await screen.findByText('New')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(CaseSummary);

    expect((await screen.findAllByText('Opened')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(CaseHoverCard);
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
    const cases = [
      caseMother.build({ id: 'demo:1', subject: 'Comet', status: 'new' }),
      caseMother.build({ id: 'demo:2', subject: 'Zephyr', status: 'new' }),
    ];
    TestBed.createComponent(CasePicker, {
      bindings: [
        inputBinding('cases', () => cases),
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
    TestBed.createComponent(CaseSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading cases');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const supportCase = caseMother.build({
    ...{ id: 'demo:1', subject: 'Comet', status: 'new' },

    openedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('case', () => supportCase)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
