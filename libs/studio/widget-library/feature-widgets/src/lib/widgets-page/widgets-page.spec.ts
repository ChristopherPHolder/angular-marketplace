import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidgetLibraryFakes } from '@marketplace/studio/widget-library/testing';
import { WidgetsPage } from './widgets-page';

describe(WidgetsPage, () => {
  it('says where a widget is used already, and opens it', async () => {
    TestBed.configureTestingModule({
      providers: [provideWidgetLibraryFakes(), provideRouter([])],
    });
    const open = vi
      .spyOn(TestBed.inject(Router), 'navigateByUrl')
      .mockResolvedValue(true);
    TestBed.createComponent(WidgetsPage);

    await userEvent.click(
      await screen.findByRole('button', { name: /Gallery.*Used 1×/ }),
    );

    expect(decodeURIComponent(open.mock.calls[0][0].toString())).toBe(
      '/sneakers/studio/widget-library/widget-options?widget=listing/details/gallery',
    );
  });
});
