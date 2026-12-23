import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { UpgradesWidget } from '../upgrades-widget/upgrades-widget';

describe(UpgradesWidget, () => {
  it('says which was the highest', async () => {
    mountUpgrades();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('November');
  });

  it('has every number in its table', async () => {
    mountUpgrades();
    const table = within(
      await screen.findByRole('table', { name: 'Upgrades' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountUpgrades(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(UpgradesWidget);
  }
});
