import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { FileSizeAlertWidget } from '../file-size-alert-widget/file-size-alert-widget';

describe(FileSizeAlertWidget, () => {
  it('says which was the highest', async () => {
    mountFileSizeAlert();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Friday');
  });

  it('has every number in its table', async () => {
    mountFileSizeAlert();
    const table = within(
      await screen.findByRole('table', { name: 'Megabytes' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountFileSizeAlert(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(FileSizeAlertWidget);
  }
});
