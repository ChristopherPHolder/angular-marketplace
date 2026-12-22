import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { provideWidgetLibraryFakes } from '@marketplace/studio/widget-library/testing';
import { WidgetPickerWidget } from './widget-picker-widget';

describe(WidgetPickerWidget, () => {
  it('opens what can be chosen about a widget', async () => {
    placeWidget({});
    const open = vi
      .spyOn(TestBed.inject(Router), 'navigateByUrl')
      .mockResolvedValue(true);

    await userEvent.click(
      await screen.findByRole('button', { name: /Buy box/ }),
    );

    expect(open.mock.calls[0][0].toString()).toContain('buy-box');
  });

  it('can leave out what stands somewhere already', async () => {
    placeWidget({ options: { shows: 'widgets on no page yet' } });
    const draft = TestBed.inject(StudioDraft);
    await expect.poll(() => draft.configuration()).toBeDefined();
    await screen.findByText('There is no widget like that.');

    draft.edit({ pages: {} });

    await screen.findByRole('button', { name: /Buy box/ });
  });

  function placeWidget(placed: object) {
    TestBed.configureTestingModule({
      providers: [
        provideWidgetLibraryFakes(),
        provideRouter([]),
        provideWidget(placed),
      ],
    });
    TestBed.createComponent(WidgetPickerWidget);
  }
});
