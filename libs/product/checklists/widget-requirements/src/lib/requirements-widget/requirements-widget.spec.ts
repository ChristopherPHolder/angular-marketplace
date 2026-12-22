import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountOnListing } from '@marketplace/product/basics/testing';
import { RequirementsWidget } from './requirements-widget';

const DOG = {
  listing: { title: 'Shepherd, 2 years' },
  says: { requirements: ['A garden', 'Time for walks'] },
  fields: { requirements: { type: 'list' } },
};

describe(RequirementsWidget, () => {
  it('counts what somebody has for a dog, and keeps that', async () => {
    const { recall } = mountOnListing(RequirementsWidget, DOG);

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'A garden' }),
    );

    await expect.poll(readStatus).toBe('1 of 2 done');
    expect(recall('checklists')).toEqual([
      {
        listingId: 'demo:1',
        title: 'Shepherd, 2 years',
        tasks: [
          { name: 'A garden', isDone: true },
          { name: 'Time for walks', isDone: false },
        ],
      },
    ]);
    expect(
      screen.getByRole('link', { name: 'See all your checklists' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says when somebody is ready, whatever is only good to have', async () => {
    mountOnListing(RequirementsWidget, {
      says: {
        entry: ['Passport | Ask early | yes', 'A phrase book | | no'],
      },
      fields: {
        entry: {
          type: 'table',
          settings: {
            columns: [
              { name: 'what', label: 'What' },
              { name: 'why', label: 'Why' },
              { name: 'must', label: 'Needed', type: 'yes-no' },
            ],
          },
        },
      },
      options: { field: 'entry', ready: 'You are ready to travel' },
      remembers: {
        checklists: [
          {
            listingId: 'demo:1',
            title: 'A trip',
            tasks: [{ name: 'Passport', isDone: true }],
          },
        ],
      },
    });

    await expect.poll(readStatus).toBe('You are ready to travel');
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
  });

  it('gives its place back when nothing is asked', async () => {
    const { host } = mountOnListing(RequirementsWidget, { ...DOG, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readStatus = () => screen.queryByRole('status')?.textContent?.trim();
});
