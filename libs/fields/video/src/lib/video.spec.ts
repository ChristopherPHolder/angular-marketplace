import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { OnlyWithFilter as VideoFilter } from '@marketplace/fields/shared';
import { VideoDisplay } from './video-display/video-display';
import { VideoCardLabel } from './video-card-label/video-card-label';
import { VideoFormInput } from './video-form-input/video-form-input';
import { VideoComparisonCell } from './video-comparison-cell/video-comparison-cell';
import { VideoTableCell } from './video-table-cell/video-table-cell';
import { drawField } from '@marketplace/fields/testing';
import { PlainSettings as VideoSettings } from '@marketplace/fields/shared';

const attribute: AttributeDefinition = {
  name: 'video',
  label: 'Video',
  type: 'video',
};

const { show, edit } = drawField(attribute);

describe('fields/video', () => {
  it.each([
    [
      { url: '/videos/1.mp4', title: 'First ride', seconds: 185 },
      'First ride 3:05',
    ],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(VideoDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['javascript:alert(1)'],
    [{ title: 'First ride' }],
    [12],
    [null],
    [['/videos/1.mp4']],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(VideoDisplay, {
      url: '/videos/1.mp4',
      title: 'First ride',
      seconds: 185,
    });
    await expect.poll(read).toBe('First ride 3:05');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      VideoCardLabel,
      { url: '/videos/1.mp4', seconds: 65 },
      '1:05',
    ],
    [
      'table cell',
      VideoTableCell,
      { url: '/videos/1.mp4', title: 'First ride' },
      'First ride',
    ],
    [
      'comparison cell',
      VideoComparisonCell,
      { url: '/videos/1.mp4', seconds: 4000 },
      '1:06:40',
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

  it('names the button that plays it', async () => {
    show(VideoDisplay, { url: '/videos/1.mp4', title: 'First ride' });

    await screen.findByRole('button', { name: 'Play: First ride' });
  });

  it('filters out listings without one', async () => {
    const changed = edit(VideoFilter);

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Only with a video' }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only with a video' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets people watch a video before it is uploaded', async () => {
    // jsdom has no addresses for files.
    URL.createObjectURL = () => 'blob:preview';
    URL.revokeObjectURL = () => undefined;
    const changed = edit(VideoFormInput);
    const ride = new File(['x'], 'ride.mp4', { type: 'video/mp4' });

    await userEvent.upload(
      await screen.findByLabelText('Choose a video or drop it here'),
      ride,
    );
    await userEvent.type(
      await screen.findByLabelText('What it shows'),
      'First ride',
    );

    expect(changed).toHaveBeenLastCalledWith({
      url: '',
      title: 'First ride',
      file: ride,
    });
    const player = await screen.findByLabelText<HTMLVideoElement>('First ride');
    expect(player.src).toBe('blob:preview');
  });

  it('says how large a video can be', async () => {
    const changed = edit(VideoFormInput);
    const film = new File(['x'], 'film.mp4', { type: 'video/mp4' });
    Object.defineProperty(film, 'size', { value: 900_000_000 });

    await userEvent.upload(
      await screen.findByLabelText('Choose a video or drop it here'),
      film,
    );

    await screen.findByText('This file is larger than 200 MB');
    expect(changed).not.toHaveBeenCalled();
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(VideoSettings);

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
