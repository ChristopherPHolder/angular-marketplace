import { screen } from '@testing-library/dom';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { ProfileWidget } from './profile-widget';

const WHISKY = {
  says: { smoke: 8, fruit: 3, oak: 6 },
  fields: {
    smoke: { label: 'Smoke' },
    fruit: { label: 'Fruit' },
    oak: { label: 'Oak' },
  },
  options: {
    title: 'How it tastes',
    points: [
      { field: 'smoke', usual: 4 },
      { field: 'fruit' },
      { field: 'oak' },
    ],
  },
};

describe(ProfileWidget, () => {
  it('draws the taste of a whisky as a wheel, and says what stands out', async () => {
    mountOnListing(ProfileWidget, WHISKY);

    expect(
      (await screen.findAllByText('Most of all: Smoke, Oak')).length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByLabelText(/How it tastes/).length).toBeGreaterThan(0);
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('puts a mattress between soft and firm', async () => {
    mountOnListing(ProfileWidget, {
      says: { firm: 4, warm: 1 },
      options: {
        most: 5,
        points: [
          { field: 'firm', name: 'Firm', opposite: 'Soft' },
          { field: 'warm', name: 'Warm', opposite: 'Airy' },
        ],
      },
      design: 'bars',
    });

    expect(wordsOfAll(await screen.findAllByRole('listitem'))).toEqual([
      'Soft Firm',
      'Airy Warm',
    ]);
    expect(screen.getByRole('img', { name: '4 of 5' })).toBeTruthy();
  });

  it('takes bars when there is too little for a wheel', async () => {
    mountOnListing(ProfileWidget, { ...WHISKY, says: { smoke: 8, oak: 2 } });

    expect(await screen.findAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Usual')).toBeInstanceOf(HTMLElement);
  });

  it('gives its place back when nobody said anything', async () => {
    const { host } = mountOnListing(ProfileWidget, { ...WHISKY, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
