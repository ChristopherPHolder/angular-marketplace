import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { OnlyWithFilter as AudioFilter } from '@marketplace/fields/shared';
import { AudioDisplay } from './audio-display/audio-display';
import { AudioCardLabel } from './audio-card-label/audio-card-label';
import { AudioFormInput } from './audio-form-input/audio-form-input';
import { AudioComparisonCell } from './audio-comparison-cell/audio-comparison-cell';
import { AudioTableCell } from './audio-table-cell/audio-table-cell';
import { drawField } from '@marketplace/fields/testing';
import { PlainSettings as AudioSettings } from '@marketplace/fields/shared';

const attribute: AttributeDefinition = {
  name: 'audio',
  label: 'Audio',
  type: 'audio',
};

const { show, edit } = drawField(attribute);

describe('fields/audio', () => {
  it.each([
    [
      { url: '/songs/1.mp3', title: 'Night train', seconds: 185 },
      'Night train 3:05',
    ],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(AudioDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['javascript:alert(1)'],
    [{ title: 'Night train' }],
    [12],
    [null],
    [['/songs/1.mp3']],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(AudioDisplay, {
      url: '/songs/1.mp3',
      title: 'Night train',
      seconds: 185,
    });
    await expect.poll(read).toBe('Night train 3:05');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    ['card label', AudioCardLabel, { url: '/songs/1.mp3' }, 'Listen'],
    [
      'table cell',
      AudioTableCell,
      { url: '/songs/1.mp3', title: 'Night train', seconds: 59.6 },
      'Night train 1:00',
    ],
    [
      'comparison cell',
      AudioComparisonCell,
      { url: '/songs/1.mp3', seconds: 65 },
      '1:05',
    ],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('loads nothing before somebody wants to hear it', async () => {
    show(AudioDisplay, { url: '/songs/1.mp3', title: 'Night train' });

    const player =
      await screen.findByLabelText<HTMLAudioElement>('Night train');
    expect(player.preload).toBe('none');
    expect(player.controls).toBe(true);
  });

  it('filters out listings without one', async () => {
    const changed = edit(AudioFilter);

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Only with something to listen to',
      }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only with something to listen to' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('makes a title of the name of the file', async () => {
    // jsdom has no addresses for files.
    URL.createObjectURL = () => 'blob:preview';
    URL.revokeObjectURL = () => undefined;
    const changed = edit(AudioFormInput);
    const song = new File(['x'], '02 Night train.mp3', { type: 'audio/mpeg' });

    await userEvent.upload(
      await screen.findByLabelText('Choose a recording or drop it here'),
      song,
    );

    expect(changed).toHaveBeenLastCalledWith({
      url: '',
      title: 'Night train',
      file: song,
    });
    const player =
      await screen.findByLabelText<HTMLAudioElement>('Night train');
    expect(player.src).toBe('blob:preview');
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(AudioSettings);

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );
    await userEvent.click(screen.getByLabelText('Show it on cards'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      filter: 'yes-no',
      onCard: true,
    });
  });
});
