import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountOnListing } from '@marketplace/product/basics/testing';
import { LevelWidget } from './level-widget';

const COURSE = {
  says: { level: 'Advanced' },
  fields: {
    level: { options: ['Beginner', 'Some experience', 'Advanced', 'Expert'] },
  },
};

describe(LevelWidget, () => {
  it('takes the levels of a course from its field', async () => {
    mountOnListing(LevelWidget, COURSE);

    const here = await screen.findByRole('listitem', { current: true });
    expect(here.textContent.trim()).toBe('Advanced');
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('finds the level of a mower by how loud it is', async () => {
    mountOnListing(LevelWidget, {
      says: { noise: 71 },
      fields: { noise: { unit: 'dB' } },
      options: {
        field: 'noise',
        levels: [
          { name: 'Quiet' },
          { name: 'Like a vacuum cleaner', from: 65, means: 'You can talk.' },
          { name: 'Loud', from: 80 },
        ],
      },
    });

    const here = await screen.findByRole('listitem', { current: true });
    expect(here.textContent.trim()).toBe('Like a vacuum cleaner');
    expect(screen.getByText('You can talk.').textContent).toMatch(
      /^\s*71 dB\s+You can talk\.\s*$/,
    );
  });

  it.each([
    ['Advanced', 'Just right for you'],
    ['Some experience', 'One step above where you are'],
    ['Beginner', 'Well above where you are'],
    ['Expert', 'Easy for you'],
  ])('tells somebody at “%s” how far it is', async (mine, verdict) => {
    mountOnListing(LevelWidget, { ...COURSE, options: { asks: true } });

    await userEvent.selectOptions(
      await screen.findByLabelText('Where are you?'),
      mine,
    );

    await expect
      .poll(() => screen.getByRole('status').textContent)
      .toBe(verdict);
  });

  it('can be a dial', async () => {
    mountOnListing(LevelWidget, { ...COURSE, design: 'dial' });

    expect((await screen.findAllByText('Advanced')).length).toBeGreaterThan(0);
    expect(screen.queryByRole('listitem')).toBeNull();
  });

  it('gives its place back for a level nobody knows', async () => {
    const { host } = mountOnListing(LevelWidget, {
      ...COURSE,
      says: { level: 'Heroic' },
    });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
