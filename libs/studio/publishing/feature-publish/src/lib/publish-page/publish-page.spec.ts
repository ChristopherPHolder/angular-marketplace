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
import { PublishPage } from './publish-page';

describe(PublishPage, () => {
  it('publishes with a note', async () => {
    const backend = await open({ name: 'Two Feet' });

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'What is new' }),
      'A better name',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Publish for everybody' }),
    );

    await screen.findByText('Version 2 is what people see now.', {
      exact: false,
    });
    await screen.findByText('A better name');
    expect(backend.published.name).toBe('Two Feet');
  });

  it('brings an earlier version back as a draft', async () => {
    const backend = await open({ name: 'Two Feet' });
    await TestBed.inject(StudioDraft).publish('A better name');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Go back to version 1' }),
    );

    await screen.findByText('Version 1 is your draft now.', { exact: false });
    expect(backend.published.name).toBe('Two Feet');
    expect(backend.saved).not.toMatchObject({ name: 'Two Feet' });
  });

  it('waits until every problem is solved', async () => {
    const backend = await open();
    backend.setProblems({ section: 'frame', text: 'There is no such frame' });
    const draft = TestBed.inject(StudioDraft);
    draft.edit({ frame: 'nowhere' });
    await draft.save('frame');

    await screen.findByText('There is no such frame');
    expect(
      screen.getByRole('button', { name: 'Publish for everybody' }),
    ).toHaveProperty('disabled', true);
  });

  it('is only for people who may publish', async () => {
    await open({ name: 'Two Feet' }, [
      'studio.publishing.view',
      'studio.markets.manage',
    ]);

    await screen.findByText('Publishing takes another permission.', {
      exact: false,
    });
    expect(
      screen.queryByRole('button', { name: 'Publish for everybody' }),
    ).toBeNull();
  });

  async function open(changes: Changes = {}, permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes({ permissions }), provideRouter([])],
    });
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    draft.edit(changes);
    await draft.save(...(Object.keys(changes) as SectionName[]));
    TestBed.createComponent(PublishPage);
    return TestBed.inject(StudioBackendFake);
  }
});
