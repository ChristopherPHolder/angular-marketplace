import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { listingMother } from '@marketplace/entities/listing/testing';
import { SavedSearch } from '@marketplace/entities/saved-search/model';
import { savedSearchMother } from '@marketplace/entities/saved-search/testing';
import { provideSavedSearchesFakes } from '@marketplace/search/saved-searches/testing';
import { SavedSearchesPage } from './saved-searches-page';

describe(SavedSearchesPage, () => {
  it('shows what came since the last look, until somebody looks', async () => {
    openPage([saved('Oak table', '2026-05-10T12:00:00.000Z')]);
    const card = await findCard('Oak table');
    await within(card).findByText('1 new');

    await userEvent.click(
      within(card).getByRole('link', { name: 'Oak table' }),
    );

    await expect.poll(() => within(card).queryByText('1 new')).toBeNull();
  });

  it('stops telling somebody who doesn’t want to hear about it', async () => {
    openPage([saved('Oak table')]);
    const tellMe = await screen.findByRole<HTMLInputElement>('switch', {
      name: 'Tell me about new ones',
    });
    expect(tellMe.checked).toBe(true);

    await userEvent.click(tellMe);

    await expect.poll(() => tellMe.disabled).toBe(false);
    expect(tellMe.checked).toBe(false);
  });

  it('forgets one, and says what to do without any', async () => {
    openPage([saved('Oak table')]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, go on' }),
    );

    expect(
      await screen.findByText('You haven’t saved a search yet'),
    ).toBeInstanceOf(HTMLElement);
  });

  const saved = (name: string, seenAt = '2026-05-20T12:00:00.000Z') =>
    savedSearchMother.build({ name, status: 'watching', seenAt });

  const findCard = async (name: string) =>
    (await screen.findByRole('link', { name })).closest('li') as HTMLElement;

  function openPage(searches: readonly SavedSearch[]) {
    const listings = [
      listingMother.build({
        id: 'demo:1',
        publishedAt: '2026-05-11T12:00:00.000Z',
      }),
      listingMother.build({
        id: 'demo:2',
        publishedAt: '2026-05-01T12:00:00.000Z',
      }),
    ];
    TestBed.configureTestingModule({
      providers: [
        provideSavedSearchesFakes({ searches, listings }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(SavedSearchesPage);
  }
});
