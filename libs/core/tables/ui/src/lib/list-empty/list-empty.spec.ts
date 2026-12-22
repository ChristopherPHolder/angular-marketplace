import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ListEmpty } from './list-empty';

describe(ListEmpty, () => {
  it('blames the filters when there are any', async () => {
    const cleared = mountEmpty(true);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    expect(cleared).toHaveBeenCalledOnce();
    expect(screen.queryByText('No orders yet')).toBeNull();
  });

  it('says that nothing was there yet otherwise', async () => {
    mountEmpty(false);

    expect(await screen.findByText('No orders yet')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('button')).toBeNull();
  });

  function mountEmpty(isNarrowed: boolean) {
    const cleared = vi.fn<() => void>();
    TestBed.createComponent(ListEmpty, {
      bindings: [
        inputBinding('heading', () => 'No orders yet'),
        inputBinding('isNarrowed', () => isNarrowed),
        outputBinding('cleared', cleared),
      ],
    });
    return cleared;
  }
});
