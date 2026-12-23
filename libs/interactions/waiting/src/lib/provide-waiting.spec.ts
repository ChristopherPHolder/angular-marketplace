import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  InteractionsFake,
  provideInteractionsFake,
} from '@marketplace/core/interactions/testing';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { provideWaiting } from './provide-waiting';
import { WaitingChoice, waiting } from './waiting';

describe(provideWaiting, () => {
  it.each<[WaitingChoice, string]>([
    ['skeleton', ''],
    ['spinner', 'ds-spinner'],
    ['progress-bar', 'ds-progress'],
  ])('shows what loads as a %s', async (choice, instead) => {
    const { readInstead } = mountLoading();

    TestBed.inject(InteractionsFake).choose(waiting, choice);

    await expect.poll(readInstead).toBe(instead);
    expect(await screen.findAllByText('Loading offers')).toHaveLength(1);
  });

  function mountLoading() {
    TestBed.configureTestingModule({
      providers: [provideInteractionsFake(), provideWaiting()],
    });
    const { nativeElement } = TestBed.createComponent(LoadingState, {
      bindings: [inputBinding('label', () => 'Loading offers')],
    });
    const element = nativeElement as HTMLElement;
    return {
      readInstead: () =>
        element.querySelector('ds-spinner, ds-progress')?.localName ?? '',
    };
  }
});
