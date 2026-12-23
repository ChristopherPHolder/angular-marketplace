import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { LoadingLook, LoadingState } from './loading-state';

describe(LoadingState, () => {
  it('says once what is loading, however many are coming', async () => {
    const { countPlaces } = mountState('card', 8);

    expect(await screen.findByRole('status')).toHaveProperty(
      'ariaBusy',
      'true',
    );
    await expect.poll(countPlaces).toBe(8);
    expect(screen.getAllByText('Loading offers')).toHaveLength(1);
  });

  it('keeps room for a whole list unless told otherwise', async () => {
    const { countPlaces } = mountState('table');

    await expect.poll(countPlaces).toBe(5);
  });

  it('looks like what is coming', async () => {
    const { readShapes } = mountState('row');

    await expect.poll(readShapes).toEqual(['circle', 'text']);
  });

  it('has no picture where only words are coming', async () => {
    const { readShapes } = mountState('summary');

    await expect.poll(readShapes).toEqual(['block', 'text', 'text']);
  });
});

function mountState(like: LoadingLook, count?: number) {
  const { nativeElement } = TestBed.createComponent(LoadingState, {
    bindings: [
      inputBinding('label', () => 'Loading offers'),
      inputBinding('like', () => like),
      inputBinding('count', () => count),
    ],
  });
  const element = nativeElement as HTMLElement;
  return {
    countPlaces: () => element.querySelectorAll('.place').length,
    readShapes: () =>
      [...element.querySelectorAll('ds-skeleton')].map(
        ({ className }) => className,
      ),
  };
}
