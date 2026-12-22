import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { FeatureTagsWidget } from './feature-tags-widget';

describe(FeatureTagsWidget, () => {
  it('explains what a hotel means by half board', async () => {
    mountOnListing(FeatureTagsWidget, {
      says: { features: ['Pool', 'Half board'] },
      options: {
        known: [{ name: 'Half board', means: 'Breakfast and dinner.' }],
      },
    });
    const button = await screen.findByRole('button', { name: 'Half board' });
    expect(screen.queryByText('Breakfast and dinner.')).toBeNull();

    await userEvent.click(button);
    expect(await screen.findByText('Breakfast and dinner.')).toBeTruthy();

    await userEvent.click(button);
    await expect
      .poll(() => screen.queryByText('Breakfast and dinner.'))
      .toBeNull();
  });

  it('groups what a drill comes with, and says what it lacks', async () => {
    mountOnListing(FeatureTagsWidget, {
      says: { functions: ['Hammer', 'Light', 'Loop'] },
      options: {
        field: 'functions',
        showsMissing: true,
        known: [
          { name: 'Hammer', group: 'Drilling' },
          { name: 'Reverse', group: 'Drilling' },
          { name: 'Light', group: 'Handling' },
        ],
      },
    });

    expect(wordsOfAll(await screen.findAllByRole('listitem'))).toEqual([
      'Hammer',
      'Reverse Not here',
      'Light',
      'Loop',
    ]);
    expect(wordsOfAll(screen.getAllByRole('heading', { level: 3 }))).toEqual([
      'Drilling',
      'Handling',
      'More',
    ]);
  });

  it('gives its place back without a word', async () => {
    const { host } = mountOnListing(FeatureTagsWidget, {
      options: { known: [{ name: 'Light' }], showsMissing: true },
    });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
