import { Component, input, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { screen } from '@testing-library/dom';
import { ChangingPageChoice } from '../changing-page';
import { SharedPicture } from './shared-picture';

describe(SharedPicture, () => {
  it('names a listing once, however often it is on the page', async () => {
    const { ids } = mountPictures('picture-grows-into-the-next-page');
    await expect
      .poll(readNames)
      .toEqual(['picture-shop_3a_1', '', 'picture-shop_3a_2']);

    ids.set(['shop:2']);
    await expect.poll(readNames).toEqual(['picture-shop_3a_2']);
  });

  it('names nothing when the market wants something else', async () => {
    mountPictures('fade');

    await expect.poll(readNames).toEqual(['', '', '']);
  });

  const readNames = () =>
    screen
      .queryAllByRole('img')
      .map((picture) => picture.style.getPropertyValue('view-transition-name'));

  function mountPictures(choice: ChangingPageChoice) {
    TestBed.inject(MarketStore).use(
      mergeConfiguration({ interactions: { 'changing-page': choice } }),
    );
    const ids = signal(['shop:1', 'shop:1', 'shop:2']);
    TestBed.createComponent(Pictures, { bindings: [inputBinding('ids', ids)] });
    return { ids };
  }
});

@Component({
  selector: 'interaction-pictures',
  imports: [SharedPicture],
  template: `@for (id of ids(); track $index) {
    <img [interactionSharedPicture]="id" [alt]="id" />
  }`,
})
class Pictures {
  readonly ids = input.required<string[]>();
}
