import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { Accordion } from './accordion';

describe(Accordion, () => {
  it('closes the open part when another opens', async () => {
    mountArrangement(Accordion, ['care', 'sizes', 'returns']);
    await expect.poll(readVisible).toEqual(['care']);

    await userEvent.click(screen.getByRole('button', { name: 'sizes' }));

    await expect.poll(readVisible).toEqual(['sizes']);
    expect(
      screen.getByRole('button', { name: 'sizes', expanded: true }),
    ).toBeTruthy();
  });

  it('can start closed, and closes a part that is opened again', async () => {
    mountArrangement(Accordion, ['care', 'sizes'], {
      options: { openFirst: false },
    });
    const care = await screen.findByRole('button', { name: 'care' });
    expect(readVisible()).toEqual([]);

    await userEvent.click(care);
    await expect.poll(readVisible).toEqual(['care']);
    await userEvent.click(care);

    await expect.poll(readVisible).toEqual([]);
  });

  it('opens and closes all parts at once, over both columns', async () => {
    mountArrangement(Accordion, ['care', 'sizes', 'returns'], {
      options: { several: true, columns: 2 },
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Open all' }),
    );
    await expect.poll(readVisible).toEqual(['care', 'sizes', 'returns']);
    await userEvent.click(screen.getByRole('button', { name: 'Close all' }));

    await expect.poll(readVisible).toEqual([]);
  });

  it('starts with the first part a phone has', async () => {
    mountArrangement(Accordion, ['map', 'care', 'sizes'], {
      only: { map: 'desktop' },
      screen: 'phone',
    });

    await screen.findByRole('button', { name: 'care', expanded: true });
    expect(screen.queryByRole('button', { name: 'map' })).toBeNull();
  });

  it('is a heading of the level the page needs', async () => {
    mountArrangement(Accordion, ['care'], { options: { headingLevel: 2 } });

    expect(
      await screen.findByRole('heading', { name: 'care', level: 2 }),
    ).toBeTruthy();
  });
});
