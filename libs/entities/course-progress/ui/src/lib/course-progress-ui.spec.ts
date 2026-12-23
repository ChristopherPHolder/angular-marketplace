import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { courseProgressMother } from '@marketplace/entities/course-progress/testing';
import { screen } from '@testing-library/dom';
import { CourseProgressCard } from './course-progress-card/course-progress-card';
import { CourseProgressLabel } from './course-progress-label/course-progress-label';
import { CourseProgressRow } from './course-progress-row/course-progress-row';
import { provideRouter } from '@angular/router';

describe('the views of a progress in a course', () => {
  it('shows a card with a link to it', async () => {
    mount(CourseProgressCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet: Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Under way').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', CourseProgressRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect(
        (await screen.findAllByText('Comet: Eastmere')).length,
      ).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(CourseProgressLabel);

    expect(await screen.findByText('Under way')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const courseProgress = courseProgressMother.build({
    ...{
      id: 'demo:1',
      courseName: 'Comet',
      userName: 'Eastmere',
      status: 'started',
    },

    startedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('courseProgress', () => courseProgress),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
