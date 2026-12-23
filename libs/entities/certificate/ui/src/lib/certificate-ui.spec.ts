import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { certificateMother } from '@marketplace/entities/certificate/testing';
import { screen } from '@testing-library/dom';
import { CertificateCard } from './certificate-card/certificate-card';
import { CertificateHighlight } from './certificate-highlight/certificate-highlight';
import { CertificateLabel } from './certificate-label/certificate-label';
import { CertificateRow } from './certificate-row/certificate-row';
import { CertificateTile } from './certificate-tile/certificate-tile';
import { provideRouter } from '@angular/router';

describe('the views of a certificate', () => {
  it('shows a card with a link to it', async () => {
    mount(CertificateCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('To check').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', CertificateRow],
    ['tile', CertificateTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(CertificateLabel);

    expect(await screen.findByText('To check')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const certificate = certificateMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'pending' },

    issuedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('certificate', () => certificate)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
