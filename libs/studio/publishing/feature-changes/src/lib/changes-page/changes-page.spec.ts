import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  Changes,
  SectionName,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { ChangesPage } from './changes-page';

describe(ChangesPage, () => {
  it('throws one change away, and keeps the others', async () => {
    const backend = await open({ name: 'Two Feet', currency: 'CHF' });
    await screen.findByText('2 parts change');

    await userEvent.click(
      screen.getByRole('button', { name: 'Throw away: Name' }),
    );

    await screen.findByText('1 part changes');
    expect(backend.saved).toEqual({ currency: 'CHF' });
  });

  it('says when nothing is waiting', async () => {
    await open();

    await screen.findByText('Nothing is waiting');
  });

  it('lets people throw away only what they may change', async () => {
    await open({ name: 'Two Feet' }, [
      'studio.markets.view',
      'studio.publishing.manage',
    ]);

    await screen.findByText('1 part changes');
    expect(screen.queryByRole('button', { name: /Throw away/ })).toBeNull();
  });

  async function open(changes: Changes = {}, permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ permissions }), provideRouter([])],
    });
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    draft.edit(changes);
    await draft.save(...(Object.keys(changes) as SectionName[]));
    TestBed.createComponent(ChangesPage);
    return TestBed.inject(StudioBackendFake);
  }
});
