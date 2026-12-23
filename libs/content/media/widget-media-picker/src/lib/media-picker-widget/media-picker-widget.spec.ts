import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { image, provideMediaFakes } from '@marketplace/content/media/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { MediaPickerWidget } from './media-picker-widget';

describe(MediaPickerWidget, () => {
  it('finds a file, and leads to it', async () => {
    mount({});
    await screen.findByRole('link', { name: 'pier.jpg' });

    await userEvent.type(screen.getByRole('searchbox'), 'boat{Enter}');

    await expect.poll(names).toEqual(['boat.jpg']);
    expect(
      screen.getByRole('link', { name: 'boat.jpg' }).getAttribute('href'),
    ).toBe('/wheels/content/media/media-details/demo:2');
  });

  it('shows one folder when a market says so', async () => {
    mount({ title: 'Our logos', folder: 'Logos' });

    await expect.poll(names).toEqual(['logo.svg']);
    expect(screen.getByRole('heading', { name: 'Our logos' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const names = () =>
    screen
      .queryAllByRole('link', { name: /\.\w+$/ })
      .map(({ textContent }) => textContent);

  function mount(options: Record<string, unknown>) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideWidget({ options }),
        provideMediaFakes({
          files: [
            image(),
            image({ id: 'demo:2', name: 'boat.jpg' }),
            image({ id: 'demo:3', name: 'logo.svg', folder: 'Logos' }),
          ],
        }),
      ],
    });
    TestBed.createComponent(MediaPickerWidget);
  }
});
