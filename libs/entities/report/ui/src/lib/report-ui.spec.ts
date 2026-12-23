import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { reportMother } from '@marketplace/entities/report/testing';
import { screen } from '@testing-library/dom';
import { ReportCard } from './report-card/report-card';
import { ReportHighlight } from './report-highlight/report-highlight';
import { ReportLabel } from './report-label/report-label';
import { ReportRow } from './report-row/report-row';
import { ReportTile } from './report-tile/report-tile';
import { provideRouter } from '@angular/router';

describe('the views of a report', () => {
  it('shows a card with a link to it', async () => {
    mount(ReportCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ReportRow],
    ['tile', ReportTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(ReportLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const report = reportMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('report', () => report)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
