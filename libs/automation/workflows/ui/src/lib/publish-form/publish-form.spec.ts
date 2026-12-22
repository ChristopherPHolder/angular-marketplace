import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PublishForm, PublishProblem } from './publish-form';

describe(PublishForm, () => {
  it('publishes with a note about what is different', async () => {
    const { published } = await mountForm();
    expect(getPublish()?.disabled).toBe(true);

    await userEvent.type(screen.getByRole('textbox'), 'Only above 500');
    await userEvent.click(screen.getByRole('button', { name: 'Publish' }));

    expect(published).toHaveBeenCalledWith('Only above 500');
  });

  it('shows where something is wrong before anything else', async () => {
    const { shown } = await mountForm([
      { level: 'error', text: 'Say how long to wait', stepId: 's3' },
    ]);

    await userEvent.click(
      screen.getByRole('button', { name: 'Say how long to wait' }),
    );

    expect(shown).toHaveBeenCalledWith('s3');
    expect(getPublish()).toBeNull();
  });

  it('lets a hint pass', async () => {
    await mountForm([
      {
        level: 'hint',
        text: 'Nothing happens after “{way}”',
        values: { way: 'No' },
      },
    ]);

    expect(screen.getByText('Nothing happens after “No”')).toBeTruthy();
    expect(getPublish()).not.toBeNull();
  });
});

const getPublish = () =>
  screen.queryByRole<HTMLButtonElement>('button', { name: 'Publish' });

async function mountForm(problems: readonly PublishProblem[] = []) {
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'harbour', name: 'Harbour' })],
  });
  const published = vi.fn();
  const shown = vi.fn();
  TestBed.createComponent(PublishForm, {
    bindings: [
      inputBinding('problems', () => problems),
      inputBinding('version', () => 4),
      outputBinding('published', published),
      outputBinding('shown', shown),
    ],
  });
  await screen.findAllByRole('button');
  return { published, shown };
}
