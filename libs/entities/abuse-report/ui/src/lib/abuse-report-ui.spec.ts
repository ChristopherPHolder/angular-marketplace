import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { abuseReportMother } from '@marketplace/entities/abuse-report/testing';
import { screen } from '@testing-library/dom';
import { AbuseReportCard } from './abuse-report-card/abuse-report-card';
import { AbuseReportHighlight } from './abuse-report-highlight/abuse-report-highlight';
import { AbuseReportLabel } from './abuse-report-label/abuse-report-label';
import { AbuseReportRow } from './abuse-report-row/abuse-report-row';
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

  it('says where it stands', async () => {
    mount(AbuseReportLabel);

    expect(await screen.findByText('Open')).toBeTruthy();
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
