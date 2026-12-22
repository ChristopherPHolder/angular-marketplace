import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { ScanCode } from './scan-code';

describe(ScanCode, () => {
  it('says where it leads', async () => {
    mountCode('https://market.example/app');

    expect(
      await screen.findByRole('img', { name: 'Get the app' }),
    ).toBeInstanceOf(Element);
  });

  it('is drawn anew for another text', async () => {
    const { text } = mountCode('https://market.example/app');
    const drawing = async () =>
      (await screen.findByRole('img')).querySelector('path')?.getAttribute('d');
    const before = await drawing();

    text.set('https://market.example/help');

    await expect.poll(drawing).not.toBe(before);
  });

  it('is left out when the text doesn’t fit', () => {
    mountCode('x'.repeat(200));

    expect(screen.queryByRole('img')).toBeNull();
  });
});

function mountCode(start: string) {
  const text = signal(start);
  TestBed.createComponent(ScanCode, {
    bindings: [
      inputBinding('text', text),
      inputBinding('label', () => 'Get the app'),
    ],
  });
  return { text };
}
