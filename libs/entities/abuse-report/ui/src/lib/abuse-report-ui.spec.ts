import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { abuseReportMother } from '@marketplace/entities/abuse-report/testing';
import { screen } from '@testing-library/dom';
import { AbuseReportCard } from './abuse-report-card/abuse-report-card';
import { AbuseReportLabel } from './abuse-report-label/abuse-report-label';
import { AbuseReportSkeleton } from './abuse-report-skeleton/abuse-report-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a report', () => {
  it('shows a card with a link to it', async () => {
    mount(AbuseReportCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Open').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(AbuseReportLabel);

    expect(await screen.findByText('Open')).toBeTruthy();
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
