import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { film, image } from '@marketplace/content/media/testing';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { MediaTile, clockOf } from './media-tile';

describe(MediaTile, () => {
  it('says what is missing, before anybody uses it', async () => {
    show(image({ alt: ' ' }));

    expect(await screen.findByText('No description')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows how long a film is', async () => {
    show(film({ seconds: 65 }));

    expect(await screen.findByText('1:05')).toBeInstanceOf(HTMLElement);
  });

  it('is a button to choose it, without a page to go to', async () => {
    const toggled = show(image());

    await userEvent.click(
      await screen.findByRole('button', { name: 'pier.jpg' }),
    );

    expect(toggled()).toBe(1);
  });

  it('can be ticked beside its link', async () => {
    const toggled = show(image(), 'content/media/media-details/demo:1');

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose pier.jpg' }),
    );

    expect(toggled()).toBe(1);
    expect(screen.getByRole('link').textContent).toBe('pier.jpg');
  });

  function show(file: MediaAsset, link?: string): () => number {
    let times = 0;
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.createComponent(MediaTile, {
      bindings: [
        inputBinding('file', signal(file)),
        inputBinding('link', signal(link)),
        outputBinding('toggled', () => times++),
      ],
    });
    return () => times;
  }
});

describe(clockOf, () => {
  it('writes minutes and seconds', () => {
    expect([0, 9.7, 60, 754].map(clockOf)).toEqual([
      '0:00',
      '0:09',
      '1:00',
      '12:34',
    ]);
  });
});
