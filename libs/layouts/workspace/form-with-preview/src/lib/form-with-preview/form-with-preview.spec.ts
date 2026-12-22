import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { FormWithPreview } from './form-with-preview';

describe(FormWithPreview, () => {
  it('places every slot once', async () => {
    mountTemplate(FormWithPreview, 'workspace');

    await expect
      .poll(readPlaced)
      .toEqual(['navigation', 'toolbar', 'main', 'detail']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(FormWithPreview, 'workspace', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('shows the preview as wide as a desktop', async () => {
    mountTemplate(FormWithPreview, 'workspace', {
      options: { previewAs: 'desktop' },
    });

    const desktop = await screen.findByRole('button', { name: 'Desktop' });

    await expect.poll(() => desktop.getAttribute('aria-pressed')).toBe('true');
    expect(
      screen
        .getByRole('button', { name: 'Phone' })
        .getAttribute('aria-pressed'),
    ).toBe('false');
  });

  it('keeps the form while looking at the preview', async () => {
    mountTemplate(FormWithPreview, 'workspace');
    const form = await screen.findByText('the main');

    await userEvent.click(screen.getByRole('button', { name: 'Preview' }));

    await expect
      .poll(() =>
        screen
          .getByRole('button', { name: 'Edit' })
          .getAttribute('aria-pressed'),
      )
      .toBe('false');
    expect(screen.getByText('the main')).toBe(form);
  });
});
