import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { openOnListing, wordsOf } from '@marketplace/product/basics/testing';
import { MyChecklistPage } from './my-checklist-page';

const DOG = {
  listingId: 'a:1',
  title: 'Shepherd',
  tasks: [
    { name: 'A garden', isDone: true },
    { name: 'A fence', isDone: false },
  ],
};
const TRIP = {
  listingId: 'a:2',
  title: 'Island trip',
  tasks: [{ name: 'Passport', isDone: false }],
};

describe(MyChecklistPage, () => {
  it('counts what is left for everything together', async () => {
    const { recall } = await openPage();

    expect(await screen.findByText('Left to do: 2')).toBeInstanceOf(
      HTMLElement,
    );
    await userEvent.click(screen.getByRole('checkbox', { name: 'Passport' }));

    expect(await screen.findByText('Left to do: 1')).toBeInstanceOf(
      HTMLElement,
    );
    expect(recall('checklists')).toMatchObject([
      { title: 'Shepherd' },
      { title: 'Island trip', tasks: [{ isDone: true }] },
    ]);
  });

  it('takes things somebody adds, once each, and lets them go again', async () => {
    await openPage();
    const field = await screen.findByRole('textbox', {
      name: 'Something else for Island trip',
    });

    await userEvent.type(field, ' Sun cream {Enter}');
    await userEvent.type(field, 'Sun cream{Enter}');
    expect(
      await screen.findAllByRole('checkbox', { name: 'Sun cream' }),
    ).toHaveLength(1);

    await userEvent.click(
      screen.getByRole('button', { name: 'Remove Sun cream' }),
    );
    await expect
      .poll(() => screen.queryByRole('checkbox', { name: 'Sun cream' }))
      .toBeNull();
  });

  it('hides what is done', async () => {
    await openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Hide what is done' }),
    );

    await expect
      .poll(() => screen.getAllByRole('checkbox').map(wordsOfLabel))
      .toEqual(['A fence', 'Passport']);
  });

  it('gives a list back that was removed by mistake', async () => {
    await openPage();
    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove the list for Shepherd',
      }),
    );
    const status = screen.getByRole('status');
    await expect.poll(() => wordsOf(status)).toMatch(/Shepherd is gone/);
    expect(screen.queryByRole('link', { name: 'Shepherd' })).toBeNull();

    await userEvent.click(within(status).getByRole('button', { name: 'Undo' }));

    expect(
      await screen.findByRole('link', { name: 'Shepherd' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says how to start one', async () => {
    await openOnListing(MyChecklistPage, {});

    expect(
      await screen.findByRole('heading', { name: 'Nothing to prepare yet' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const openPage = () =>
    openOnListing(MyChecklistPage, { remembers: { checklists: [DOG, TRIP] } });

  const wordsOfLabel = (box: HTMLElement) =>
    wordsOf(box.closest('label') as HTMLElement);
});
