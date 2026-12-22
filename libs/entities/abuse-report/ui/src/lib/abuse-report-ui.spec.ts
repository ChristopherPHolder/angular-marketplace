import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { abuseReportMother } from '@marketplace/entities/abuse-report/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AbuseReportCard } from './abuse-report-card/abuse-report-card';
import { AbuseReportHeader } from './abuse-report-header/abuse-report-header';
import { AbuseReportHoverCard } from './abuse-report-hover-card/abuse-report-hover-card';
import { AbuseReportLabel } from './abuse-report-label/abuse-report-label';
import { AbuseReportPicker } from './abuse-report-picker/abuse-report-picker';
import { AbuseReportRow } from './abuse-report-row/abuse-report-row';
import { AbuseReportSkeleton } from './abuse-report-skeleton/abuse-report-skeleton';
import { AbuseReportSummary } from './abuse-report-summary/abuse-report-summary';
import { AbuseReportTile } from './abuse-report-tile/abuse-report-tile';

import { provideRouter } from '@angular/router';

describe('the views of a report', () => {
  it('shows a card with a link to it', async () => {
    mount(AbuseReportCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Open').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', AbuseReportRow],
    ['tile', AbuseReportTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(AbuseReportHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(AbuseReportLabel);

    expect(await screen.findByText('Open')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(AbuseReportSummary);

    expect((await screen.findAllByText('Reported')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(AbuseReportHoverCard);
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
    const abuseReports = [
      abuseReportMother.build({
        id: 'demo:1',
        subjectText: 'Comet',
        status: 'open',
      }),
      abuseReportMother.build({
        id: 'demo:2',
        subjectText: 'Zephyr',
        status: 'open',
      }),
    ];
    TestBed.createComponent(AbuseReportPicker, {
      bindings: [
        inputBinding('abuseReports', () => abuseReports),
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
    TestBed.createComponent(AbuseReportSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading reports');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const abuseReport = abuseReportMother.build({
    ...{ id: 'demo:1', subjectText: 'Comet', status: 'open' },

    reportedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('abuseReport', () => abuseReport)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
