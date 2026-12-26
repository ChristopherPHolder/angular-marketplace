import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ActionsFake } from '@marketplace/core/actions/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { provideSavedSearchesFakes } from '@marketplace/search/saved-searches/testing';
import { SaveThisSearchWidget } from '../save-this-search-widget/save-this-search-widget';

describe(SaveThisSearchWidget, () => {
  it('saves what the address asks for', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({}),
        provideSavedSearchesFakes(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    await TestBed.inject(Router).navigateByUrl('/?q=lamp&sort=price');
    TestBed.createComponent(SaveThisSearchWidget);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save this search' }),
    );

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'search.save', params: { query: 'q=lamp' } },
    ]);
  });
});
