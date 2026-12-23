import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { jobApplicationMother } from '@marketplace/entities/job-application/testing';
import { screen } from '@testing-library/dom';
import { JobApplicationCard } from './job-application-card/job-application-card';
import { JobApplicationLabel } from './job-application-label/job-application-label';
import { JobApplicationRow } from './job-application-row/job-application-row';
import { JobApplicationSkeleton } from './job-application-skeleton/job-application-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of an applicant', () => {
  it('shows a card with a link to it', async () => {
    mount(JobApplicationCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('New').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', JobApplicationRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(JobApplicationLabel);

    expect(await screen.findByText('New')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(JobApplicationSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading applicants');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const jobApplication = jobApplicationMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'new' },

    appliedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('jobApplication', () => jobApplication),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
