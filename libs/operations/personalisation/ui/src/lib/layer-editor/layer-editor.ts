import {
  Component,
  booleanAttribute,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { Subjects } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import {
  LayerChange,
  namesFrom,
  settingsIn,
  switchedOff,
} from '@marketplace/operations/personalisation/util';

/**
 * What one layer, the market, a group or a person, sets: the usual things in
 * fields of their own, and everything else as it is stored.
 */
@Component({
  selector: 'operations-layer-editor',
  imports: [Button, TextPipe],
  templateUrl: './layer-editor.html',
  styleUrl: './layer-editor.scss',
})
export class LayerEditor {
  readonly values = input.required<Subjects>();
  readonly isReadOnly = input(false, { transform: booleanAttribute });
  readonly changed = output<LayerChange>();

  protected readonly percentOff = linkedSignal(() =>
    String(this.values()['prices']?.['percentOff'] ?? ''),
  );
  protected readonly priceLabel = linkedSignal(() =>
    String(this.values()['prices']?.['label'] ?? ''),
  );
  protected readonly density = linkedSignal(() =>
    String(this.values()['display']?.['density'] ?? ''),
  );
  protected readonly heading = linkedSignal(() =>
    String(this.values()['content:picks']?.['heading'] ?? ''),
  );
  protected readonly picks = linkedSignal(() => {
    const listings = this.values()['content:picks']?.['listings'];
    return Array.isArray(listings) ? listings.join('\n') : '';
  });
  protected readonly off = linkedSignal(() =>
    switchedOff(this.values()['features']),
  );
  protected readonly subject = signal('');
  protected readonly json = signal('');
  protected readonly isWrong = signal(false);

  protected readonly set = computed(() =>
    Object.entries(this.values()).map(([subject, values]) => ({
      subject,
      text: JSON.stringify(values),
    })),
  );

  protected savePrices(event: Event): void {
    event.preventDefault();
    const percentOff = Number(this.percentOff());
    this.send(
      'prices',
      percentOff > 0 && { percentOff, label: this.priceLabel().trim() },
    );
  }

  protected saveDensity(density: string): void {
    const { density: _, ...others } = this.values()['display'] ?? {};
    const values = density ? { ...others, density } : others;
    this.send('display', Object.keys(values).length > 0 && values);
  }

  protected savePicks(event: Event): void {
    event.preventDefault();
    const listings = namesFrom(this.picks());
    this.send(
      'content:picks',
      listings.length > 0 && { heading: this.heading().trim(), listings },
    );
  }

  protected saveOff(event: Event): void {
    event.preventDefault();
    const names = namesFrom(this.off());
    this.send(
      'features',
      names.length > 0 &&
        Object.fromEntries(names.map((name) => [name, false])),
    );
  }

  protected saveOther(event: Event): void {
    event.preventDefault();
    const values = settingsIn(this.json());
    const subject = this.subject().trim();
    this.isWrong.set(!values || !subject);
    if (!values || !subject) return;
    this.send(subject, values);
    this.json.set('');
  }

  protected remove(subject: string): void {
    this.changed.emit({ subject, values: undefined });
  }

  /** Nothing to say takes it back. */
  private send(subject: string, values: LayerChange['values'] | false): void {
    this.changed.emit({ subject, values: values || undefined });
  }
}
