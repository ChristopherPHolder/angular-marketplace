import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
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
      await screen.findByRole('textbox', { name: /^What is new/ }),
      'A better name',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Publish for everybody' }),
    );

    await screen.findByText('Version 2 is what people see now.', {
      exact: false,
    });
    expect(backend.published.name).toBe('Two Feet');
  });

  it('takes it back when it looks wrong', async () => {
    const backend = await open({ name: 'Two Feet' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Publish for everybody' }),
    );

    await userEvent.click(await screen.findByRole('button', { name: 'Undo' }));

    await screen.findByText('Version 3 is what people see now.', {
      exact: false,
    });
    expect(backend.published.name).toBe('Sole Trade');
  });

  it('plans it for later, and can be stopped', async () => {
    const backend = await open({ name: 'Two Feet' });

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Later, by itself' }),
    );
    fireEvent.input(await screen.findByLabelText(/^Day/), {
      target: { value: '2099-03-01' },
    });
    fireEvent.input(screen.getByLabelText(/^Time/), {
      target: { value: '18:30' },
    });
    await userEvent.click(screen.getByRole('button', { name: 'Plan it' }));

    await screen.findByText(/everybody sees what Ada Field planned: Name/);
    expect(backend.planned?.at).toBe(
      new Date('2099-03-01T18:30').toISOString(),
    );
    expect(backend.published.name).toBe('Sole Trade');

    await userEvent.click(
      screen.getByRole('button', { name: 'Don’t publish it' }),
    );
    await expect.poll(() => backend.planned).toBeUndefined();
  });

  it('waits until every problem is solved', async () => {
    const backend = await open();
    backend.setProblems({ section: 'frame', text: 'There is no such frame' });
    const draft = TestBed.inject(StudioDraft);
    draft.edit({ frame: 'nowhere' });
    await draft.save('frame');

    await screen.findByText('There is no such frame');
    expect(
      screen.queryByRole('button', { name: 'Publish for everybody' }),
    ).toBeNull();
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
