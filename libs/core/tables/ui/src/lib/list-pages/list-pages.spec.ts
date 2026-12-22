import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ListPages } from './list-pages';

describe(ListPages, () => {
  it('goes to the next page', async () => {
    const pageChange = mountPages(3);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Next page' }),
    );

    expect(pageChange).toHaveBeenCalledExactlyOnceWith(2);
  });

  it('stays out of the way of a short list', () => {
    mountPages(1);

    expect(screen.queryByRole('navigation')).toBeNull();
  });

  function mountPages(count: number) {
    const pageChange = vi.fn<(page: number) => void>();
    TestBed.createComponent(ListPages, {
      bindings: [
        inputBinding('count', () => count),
        inputBinding('page', () => 1),
        outputBinding('pageChange', pageChange),
      ],
    });
    return pageChange;
  }
});
