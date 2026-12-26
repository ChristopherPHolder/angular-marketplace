import { Location } from '@angular/common';
import { Component, input, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { screen } from '@testing-library/dom';
import { ChangingPageChoice } from '../changing-page';
import { SharedParts, SharedPicture, SharedTitle } from './shared-parts';

describe(SharedParts, () => {
  it('names the one people open, once, however often it is on the page', async () => {
    const { ids } = mountPictures('picture-grows-into-the-next-page');
    await expect.poll(readNames).toEqual(['', '', '']);

    await TestBed.inject(Router).navigateByUrl('/shoes/details/shop:1?size=41');
    await expect
      .poll(readNames)
      .toEqual(['picture_20_listing_2f_shop_3a_1', '', '']);

    ids.set(['shop:2', 'shop:1']);
    await expect
      .poll(readNames)
      .toEqual(['', 'picture_20_listing_2f_shop_3a_1']);
  });

  it('names the one people come back from', async () => {
    mountPictures('picture-grows-into-the-next-page');
    await expect.poll(readNames).toEqual(['', '', '']);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/shoes/details/shop:2');
    await router.navigateByUrl('/shoes');

    await expect
      .poll(readNames)
      .toEqual(['', '', 'picture_20_listing_2f_shop_3a_2']);
  });

  it('names the one people pressed, and the same one when they come back', async () => {
    const { ids } = mountPictures('picture-grows-into-the-next-page');
    await expect.poll(readNames).toEqual(['', '', '']);
    const router = TestBed.inject(Router);
    // Without it the router doesn't hear of the back button.
    router.initialNavigation();
    await router.navigateByUrl('/shoes');
    const [, second] = screen.getAllByRole('link', { name: 'shop:1' });

    second?.focus();
    await router.navigateByUrl('/shoes/details/shop:1');
    const pressed = ['', 'picture_20_listing_2f_shop_3a_1', ''];
    await expect.poll(readNames).toEqual(pressed);

    // The list goes away with its page, and comes back with it.
    ids.set([]);
    await expect.poll(readNames).toEqual([]);
    TestBed.inject(Location).back();
    await expect.poll(() => router.url).toBe('/shoes');
    ids.set(['shop:1', 'shop:1', 'shop:2']);
    await expect.poll(readNames).toEqual(pressed);
  });

  it('names the title too, apart from the picture', async () => {
    mountPictures('picture-grows-into-the-next-page');
    const title = await screen.findByRole('link', { name: 'shop:2' });

    await TestBed.inject(Router).navigateByUrl('/shoes/details/shop:2');

    await expect
      .poll(() => title.style.getPropertyValue('view-transition-name'))
      .toBe('title_20_listing_2f_shop_3a_2');
  });

  it('names nothing when the market wants something else', async () => {
    mountPictures('fade');
    await TestBed.inject(Router).navigateByUrl('/shoes/details/shop:1');

    await expect.poll(readNames).toEqual(['', '', '']);
  });

  it('finds the picture of a listing', async () => {
    mountPictures('fade');
    await expect.poll(readNames).toEqual(['', '', '']);
    const parts = TestBed.inject(SharedParts);

    expect(parts.findPicture('listing/shop:2')).toBe(
      screen.getByAltText('shop:2'),
    );
    expect(parts.findPicture('listing/shop:9')).toBeUndefined();
  });

  const readNames = () =>
    screen
      .queryAllByRole('img')
      .map((picture) => picture.style.getPropertyValue('view-transition-name'));

  function mountPictures(choice: ChangingPageChoice) {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', children: [] }])],
    });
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
  imports: [SharedPicture, SharedTitle],
  template: `@for (id of ids(); track $index) {
    <div>
      <img [interactionSharedPicture]="'listing/' + id" [alt]="id" />
      <a href="#" [interactionSharedTitle]="'listing/' + id">{{ id }}</a>
    </div>
  }`,
})
class Pictures {
  readonly ids = input.required<string[]>();
}
