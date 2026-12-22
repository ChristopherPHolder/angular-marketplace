import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Pagination } from './pagination';

describe(Pagination, () => {
  it('goes to the page that was picked', async () => {
    const { page } = mountPagination(1);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Page 2' }),
    );

    await expect
      .poll(() => screen.getByRole('button', { current: 'page' }).textContent)
      .toContain('2');
    expect(page()).toBe(2);
  });

  it('keeps the focus on "next" at the last page and stays there', async () => {
    const { page } = mountPagination(8);
    const next = await screen.findByRole('button', { name: 'Next' });

    await userEvent.click(next);
    await expect.poll(() => next.ariaDisabled).toBe('true');
    await userEvent.click(next);

    expect(page()).toBe(9);
    expect(document.activeElement).toBe(next);
  });

  it('gives every page an address when asked to', async () => {
    mountPagination(1, (page) => `/results?page=${page}`);

    const link = await screen.findByRole('link', { name: 'Page 9' });

    expect(link.getAttribute('href')).toBe('/results?page=9');
  });

  it('has no address before the first page', async () => {
    mountPagination(1, (page) => `/results?page=${page}`);

    const previous = await screen.findByRole('link', { name: 'Previous' });

    expect(previous.hasAttribute('href')).toBe(false);
  });
});

function mountPagination(initialPage: number, href?: (page: number) => string) {
  const page = signal(initialPage);

  TestBed.createComponent(Pagination, {
    bindings: [
      twoWayBinding('page', page),
      inputBinding('pageCount', () => 9),
      inputBinding('href', () => href),
      inputBinding('label', () => 'Pages of results'),
      inputBinding('previousLabel', () => 'Previous'),
      inputBinding('nextLabel', () => 'Next'),
      inputBinding('pageLabel', () => 'Page {page}'),
    ],
  });

  return { page };
}
