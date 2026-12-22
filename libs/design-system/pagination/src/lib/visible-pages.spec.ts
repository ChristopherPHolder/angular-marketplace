import { visiblePages } from './visible-pages';

describe(visiblePages, () => {
  it('leaves out what is far from the current page', () => {
    expect(visiblePages(10, 20, 1)).toEqual([1, 'gap', 9, 10, 11, 'gap', 20]);
  });

  it('shows a page instead of a gap that would hide only that one', () => {
    expect(visiblePages(4, 20, 1)).toEqual([1, 2, 3, 4, 5, 'gap', 20]);
  });

  it('shows every page when there are few', () => {
    expect(visiblePages(1, 3, 1)).toEqual([1, 2, 3]);
  });
});
