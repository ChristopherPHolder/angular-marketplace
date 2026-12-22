import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { DownloadCardOptions } from '../download-card-options';
import { DownloadCardSettings } from '../download-card-settings/download-card-settings';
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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

  function mountSettings(options: Partial<DownloadCardOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<DownloadCardOptions>) => void>();
    TestBed.createComponent(DownloadCardSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
