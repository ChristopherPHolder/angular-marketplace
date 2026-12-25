import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readImage, ratioOf } from './image';
import { ImageDisplay } from './image-display/image-display';
import { ImageCardLabel } from './image-card-label/image-card-label';
import { ImageFormInput } from './image-form-input/image-form-input';
import { ImageComparisonCell } from './image-comparison-cell/image-comparison-cell';
import { ImageTableCell } from './image-table-cell/image-table-cell';
import { drawField } from '@marketplace/fields/testing';

const attribute: AttributeDefinition = {
  name: 'image',
  label: 'Image',
  type: 'image',
};

const { show, edit } = drawField(attribute);

describe('fields/image', () => {
  it.each([
    [
      'card label',
      ImageCardLabel,
      { url: '/photos/1.jpg', alt: 'Red bike' },
      'Image',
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

  it('keeps the place free while the picture loads', async () => {
    expect(ratioOf({ url: '/1.jpg', alt: '', width: 1200, height: 800 })).toBe(
      '1200 / 800',
    );
    expect(ratioOf({ url: '/1.jpg', alt: '' })).toBeUndefined();
  });

  it('says what is on the picture, in every place', async () => {
    const bike = { url: '/photos/1.jpg', alt: 'Red bike' };

    show(ImageDisplay, bike);
    await screen.findByRole('img', { name: 'Red bike' });

    show(ImageComparisonCell, bike);
    await screen.findByRole('img', { name: 'Red bike' });

    show(ImageTableCell, bike);
    await screen.findByRole('img', { name: 'Red bike' });
  });

  it('shows nothing instead of something that is no picture', async () => {
    const { value } = show(ImageDisplay, {
      url: '/photos/1.jpg',
      alt: 'Red bike',
    });
    await screen.findByRole('img');

    value.set({ url: 'javascript:alert(1)', alt: 'Red bike' });
    await expect.poll(() => screen.queryByRole('img')).toBeNull();

    expect(readImage({ alt: 'Red bike' })).toBeUndefined();
    expect(readImage(['/photos/1.jpg'])).toBeUndefined();
  });

  it('shows a picture before it is uploaded, and asks what is on it', async () => {
    // jsdom has no addresses for files.
    URL.createObjectURL = () => 'blob:preview';
    URL.revokeObjectURL = () => undefined;
    const changed = edit(ImageFormInput);
    const photo = new File(['x'], 'front.jpg', { type: 'image/jpeg' });

    await userEvent.upload(
      await screen.findByLabelText('Choose a picture or drop it here'),
      photo,
    );
    await userEvent.type(
      await screen.findByLabelText('What is on it'),
      'Red bike',
    );

    expect(changed).toHaveBeenLastCalledWith({
      url: '',
      alt: 'Red bike',
      file: photo,
    });
    const image = await screen.findByRole<HTMLImageElement>('img', {
      name: 'Red bike',
    });
    expect(image.src).toBe('blob:preview');
  });
});
