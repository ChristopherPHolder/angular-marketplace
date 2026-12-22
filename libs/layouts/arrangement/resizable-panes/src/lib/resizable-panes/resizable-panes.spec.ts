import { screen } from '@testing-library/dom';
import { mountArrangement } from '@marketplace/core/layout/testing';
import { ResizablePanes } from './resizable-panes';

describe(ResizablePanes, () => {
  it('starts with the widths the market wants', async () => {
    mountArrangement(ResizablePanes, ['chats', 'messages', 'offer'], {
      options: { first: 30 },
    });

    await expect.poll(getSizes).toEqual(['30', '35', '35']);
  });

  it('leaves room for the other panes', async () => {
    mountArrangement(ResizablePanes, ['chats', 'messages'], {
      options: { first: 90, smallest: 20 },
    });

    await expect.poll(getSizes).toEqual(['80', '20']);
  });

  it('changes only the panes next to the line', async () => {
    mountArrangement(ResizablePanes, ['chats', 'messages', 'offer'], {
      options: { first: 40 },
    });
    const line = await screen.findByRole<HTMLInputElement>('slider', {
      name: 'Width of messages',
    });

    line.value = '20';
    line.dispatchEvent(new Event('input'));

    await expect.poll(getSizes).toEqual(['40', '20', '40']);
  });

  it('puts a line between the panes that each screen has', async () => {
    mountArrangement(ResizablePanes, ['chats', 'map', 'messages'], {
      options: { first: 50 },
      only: {
        map: 'desktop',
      },
    });

    await expect.poll(getLines).toEqual([
      { name: 'Width of chats', className: 'core-only-phone' },
      { name: 'Width of chats', className: 'core-only-desktop' },
      { name: 'Width of map', className: 'core-only-desktop' },
    ]);
  });

  function getSizes() {
    return screen
      .getAllByRole('region')
      .map((pane) => pane.style.getPropertyValue('--size'));
  }

  function getLines() {
    return screen.getAllByRole('slider').map((line) => ({
      name: line.getAttribute('aria-label'),
      className: line.className,
    }));
  }
});
