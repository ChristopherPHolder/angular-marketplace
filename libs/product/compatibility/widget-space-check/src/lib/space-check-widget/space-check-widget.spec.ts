import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  readAnswer,
} from '@marketplace/product/basics/testing';
import { SpaceCheckWidget } from './space-check-widget';

const FRIDGE = {
  says: { width: 60, height: 185, depth: 65 },
  fields: {
    width: { unit: 'cm' },
    height: { unit: 'cm' },
    depth: { unit: 'cm' },
  },
};

describe(SpaceCheckWidget, () => {
  it('knows whether a fridge stands in a corner, with air around it', async () => {
    const { recall } = mountOnListing(SpaceCheckWidget, {
      ...FRIDGE,
      options: { place: 'The corner', gap: 2 },
    });

    await measure({ Width: '66', Height: '200', Depth: '66' });
    await expect
      .poll(readAnswer)
      .toBe('It is 3 cm too deep This counts 2 cm of free space on every side');

    await measure({ Depth: '75' });
    await expect.poll(readAnswer).toMatch(/^It fits, with 2 cm to spare/);
    expect(recall('space-The corner')).toEqual({
      width: 66,
      height: 200,
      depth: 75,
    });
  });

  it('knows a sofa from one field with all three', async () => {
    mountOnListing(SpaceCheckWidget, {
      says: { dimensions: { width: 2.1, height: 0.8, depth: 0.9, unit: 'm' } },
      options: { goes: 'through', place: 'Your door', turns: true },
    });

    await measure({ Width: '85', Height: '200' });

    await expect.poll(readAnswer).toMatch(/^It fits, with 5 cm to spare/);
  });

  it('turns a rug to get it through a door, in inches', async () => {
    mountOnListing(SpaceCheckWidget, {
      market: { language: 'en-US' },
      says: { width: 3, height: 0.4, depth: 0.4 },
      fields: {
        width: { unit: 'm' },
        height: { unit: 'm' },
        depth: { unit: 'm' },
      },
      options: { goes: 'through', place: 'Your door' },
    });

    await measure({ Width: '32', Height: '80' });

    await expect
      .poll(readAnswer)
      .toBe('It fits, with 16.3 in to spare You have to turn it for that');
    expect(screen.queryByRole('textbox', { name: 'Depth' })).toBeNull();
  });

  it('waits for every side, and forgets what makes no sense', async () => {
    mountOnListing(SpaceCheckWidget, {
      ...FRIDGE,
      remembers: { 'space-Your space': { width: 80, height: -3, depth: 'x' } },
    });
    await expect
      .poll(
        () =>
          screen.queryByRole<HTMLInputElement>('textbox', { name: 'Width' })
            ?.value,
      )
      .toBe('80');
    expect(readAnswer()).toBe('');
  });

  it('gives its place back when a side is missing', async () => {
    const { host } = mountOnListing(SpaceCheckWidget, {
      ...FRIDGE,
      says: { width: 60, height: 185 },
    });

    await expect.poll(() => host.hidden).toBe(true);
  });

  async function measure(sides: Readonly<Record<string, string>>) {
    for (const [side, value] of Object.entries(sides)) {
      const field = await screen.findByRole('textbox', { name: side });
      await userEvent.clear(field);
      await userEvent.type(field, `${value}{Tab}`);
    }
  }
});
