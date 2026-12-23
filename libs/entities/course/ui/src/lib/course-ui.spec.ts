import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { courseMother } from '@marketplace/entities/course/testing';
import { screen } from '@testing-library/dom';
import { CourseCard } from './course-card/course-card';
import { CourseLabel } from './course-label/course-label';
import { CourseRow } from './course-row/course-row';
import { CourseTile } from './course-tile/course-tile';
import { provideRouter } from '@angular/router';

describe('the views of a course', () => {
  it('shows a card with a link to it', async () => {
    mount(CourseCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Being written').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', CourseRow],
    ['tile', CourseTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(CourseLabel);

    expect(await screen.findByText('Being written')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const course = courseMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },

    price: { amount: 120, currency: 'EUR' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('course', () => course)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
