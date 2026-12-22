import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  Changes,
  SectionName,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { UnpublishedChangesWidget } from './unpublished-changes-widget';

describe(UnpublishedChangesWidget, () => {
  it('counts and names what waits', async () => {
    await open({ name: 'Two Feet', currency: 'CHF' });

    const heading = await screen.findByRole('heading');
    expect(heading.textContent).toContain('2 unpublished changes');
    expect(
      screen.getAllByRole('link').map(({ textContent }) => textContent.trim()),
    ).toEqual(['Name', 'Currency', 'Look and publish']);
  });

  async function open(changes: Changes = {}, permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ permissions }), provideRouter([])],
    });
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    draft.edit(changes);
    await draft.save(...(Object.keys(changes) as SectionName[]));
    TestBed.createComponent(UnpublishedChangesWidget);
    return TestBed.inject(StudioBackendFake);
  }
});
