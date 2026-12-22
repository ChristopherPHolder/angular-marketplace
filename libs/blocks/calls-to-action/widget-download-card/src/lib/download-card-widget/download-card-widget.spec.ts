import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { DownloadCardWidget } from '../download-card-widget/download-card-widget';

describe(DownloadCardWidget, () => {
  it('says what kind of file it is before anybody loads it', async () => {
    mountDownloadCard({
      options: { file: '/prices.xlsx', kind: 'Excel', size: '40 KB' },
    });

    const link = await screen.findByRole('link', {
      name: /Download.*Excel.*40 KB/s,
    });
    expect(link).toHaveProperty('pathname', '/prices.xlsx');
    expect(link.hasAttribute('download')).toBe(true);
  });

  it('says what matters', async () => {
    mountDownloadCard();

    expect(
      (await screen.findAllByText('Take it with you')).length,
    ).toBeGreaterThan(0);
  });

  function mountDownloadCard(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(DownloadCardWidget);
  }
});
